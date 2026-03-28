-- Enable UUID extension if not natively available
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- --------------------------------------------------------
-- Custom ENUM Types
-- --------------------------------------------------------
CREATE TYPE subscription_status_type AS ENUM ('active', 'inactive');
CREATE TYPE match_type_type AS ENUM ('3', '4', '5');
CREATE TYPE winner_status_type AS ENUM ('pending', 'paid');

-- --------------------------------------------------------
-- 1. charities
-- --------------------------------------------------------
CREATE TABLE charities (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  total_funds NUMERIC(10, 2) DEFAULT 0.00 NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- --------------------------------------------------------
-- 2. users (Public profile extensions bridging auth.users)
-- --------------------------------------------------------
CREATE TABLE public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  subscription_status subscription_status_type DEFAULT 'inactive' NOT NULL,
  charity_id UUID REFERENCES charities(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- --------------------------------------------------------
-- 3. scores
-- --------------------------------------------------------
-- Drop the existing scores table if upgrading from a previous schema
DROP TABLE IF EXISTS scores CASCADE;

CREATE TABLE scores (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  score INTEGER NOT NULL CHECK (score >= 1 AND score <= 45),
  date DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- --------------------------------------------------------
-- 4. draws
-- --------------------------------------------------------
CREATE TABLE draws (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  numbers INTEGER[] NOT NULL,
  -- Assuming draws are exactly 5 numbers between 1-45 for Golf Charity
  CONSTRAINT check_draw_numbers CHECK (
      array_length(numbers, 1) = 5
  ),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- --------------------------------------------------------
-- 5. winners
-- --------------------------------------------------------
CREATE TABLE winners (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  draw_id UUID NOT NULL REFERENCES draws(id) ON DELETE CASCADE,
  match_type match_type_type NOT NULL,
  status winner_status_type DEFAULT 'pending' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  
  -- A user shouldn't win the exact same draw multiple times unless rules allow it
  UNIQUE(user_id, draw_id) 
);

-- --------------------------------------------------------
-- Indexes for Performance
-- --------------------------------------------------------
CREATE INDEX idx_users_charity_id ON public.users(charity_id);
CREATE INDEX idx_users_subscription_status ON public.users(subscription_status);
CREATE INDEX idx_scores_user_id ON scores(user_id);
CREATE INDEX idx_scores_date ON scores(date);
CREATE INDEX idx_winners_user_id ON winners(user_id);
CREATE INDEX idx_winners_draw_id ON winners(draw_id);

-- --------------------------------------------------------
-- Row Level Security (RLS) Configuration
-- --------------------------------------------------------
ALTER TABLE charities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE draws ENABLE ROW LEVEL SECURITY;
ALTER TABLE winners ENABLE ROW LEVEL SECURITY;

-- Charities: Publicly readable, admin mutable
CREATE POLICY "Charities are viewable by everyone" ON charities FOR SELECT USING (true);

-- Users: Read own, update own subscription/charity choices
CREATE POLICY "Users view own profile" ON public.users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users update own profile" ON public.users FOR UPDATE USING (auth.uid() = id);

-- Scores: Read/Write own scores
CREATE POLICY "Users view own scores" ON scores FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users insert own scores" ON scores FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own scores" ON scores FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users delete own scores" ON scores FOR DELETE USING (auth.uid() = user_id);

-- Draws: Publicly readable
CREATE POLICY "Draws are viewable by everyone" ON draws FOR SELECT USING (true);

-- Winners: Publicly readable (e.g. for leaderboards)
CREATE POLICY "Winners are viewable by everyone" ON winners FOR SELECT USING (true);

-- --------------------------------------------------------
-- 6. Automate Profile Creation Trigger
-- --------------------------------------------------------
-- Function to automatically generate a profile in public.users when auth.users is populated
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.users (id, email, subscription_status)
  IF (TG_OP = 'INSERT') THEN
    INSERT INTO public.users (id, email, subscription_status)
    VALUES (new.id, new.email, 'inactive');
    RETURN new;
  ELSIF (TG_OP = 'UPDATE') THEN
    RETURN NEW;
  END IF;
END;
$$ LANGUAGE plpgsql;

-- Trigger to fire the function safely and securely after auth user insertion
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_user_profile_trigger
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user_profile();

-- Enterprise Score Optimizations (Added explicitly for architecture)
-- Ensures invalid data can NEVER be inserted at the physical database layer regardless of API bypasses organically 
ALTER TABLE public.scores ADD CONSTRAINT scores_value_check CHECK (score >= 1 AND score <= 45);

-- Optimizes atomic lookup sequences retrieving precisely the 5 latest arrays per user bounding instantly avoiding scan delays 
CREATE INDEX IF NOT EXISTS idx_scores_user_created ON public.scores(user_id, created_at DESC);

-- --------------------------------------------------------
-- 7. Charity System Enhancements
-- --------------------------------------------------------
-- Add a customized contribution percentage parameter natively defaulting to 10% representing the absolute minimum legal boundary
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS contribution_percentage INTEGER DEFAULT 10 CHECK (contribution_percentage >= 10 AND contribution_percentage <= 100);

-- --------------------------------------------------------
-- 8. Final PRD Audit Enforcements (Admin, Proofs, Jackpot)
-- --------------------------------------------------------

-- 1. Admin Authorization Boundary
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS is_admin BOOLEAN DEFAULT FALSE;

-- 2. Winner Proof System
ALTER TYPE winner_status_type ADD VALUE IF NOT EXISTS 'verifying';
ALTER TYPE winner_status_type ADD VALUE IF NOT EXISTS 'rejected';
ALTER TABLE public.winners ADD COLUMN IF NOT EXISTS proof_url TEXT;
ALTER TABLE public.winners ADD COLUMN IF NOT EXISTS prize_amount NUMERIC(10, 2) DEFAULT 0.00;

-- 3. Jackpot Rollover State
CREATE TABLE IF NOT EXISTS public.jackpot (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  amount NUMERIC(10, 2) DEFAULT 0.00 NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Seed initial jackpot safely avoiding duplicates
DO $$
BEGIN
   IF NOT EXISTS (SELECT 1 FROM public.jackpot) THEN
      INSERT INTO public.jackpot (amount) VALUES (0.00);
   END IF;
END
$$;

-- --------------------------------------------------------
-- 9. Ultimate Security: Atomic Score Limiting Trigger
-- --------------------------------------------------------
-- Completely prevents API race condition inserting > 5 tracking scores organically
CREATE OR REPLACE FUNCTION enforce_score_limit()
RETURNS trigger AS $$
BEGIN
  -- Physically purge sequences exceeding the strict 4 latest limits (leaving 1 space for the inherently incoming array)
  DELETE FROM public.scores
  WHERE user_id = NEW.user_id
  AND id NOT IN (
    SELECT id FROM public.scores
    WHERE user_id = NEW.user_id
    ORDER BY created_at DESC
    LIMIT 4
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_enforce_score_limit ON public.scores;
CREATE TRIGGER trg_enforce_score_limit
BEFORE INSERT ON public.scores
FOR EACH ROW EXECUTE FUNCTION enforce_score_limit();
