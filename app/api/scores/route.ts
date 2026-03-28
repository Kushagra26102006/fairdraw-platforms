import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { scoreService } from '@/lib/services/scoreService'
import { logger } from '@/lib/utils/logger'
import { rateLimit } from '@/lib/utils/rateLimit'

export async function POST(req: Request) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      logger.warn('Unauthorized score payload submission intercept explicitly', { endpoint: 'POST /api/scores' })
      return NextResponse.json({ error: 'System Authorization Required' }, { status: 401 })
    }

    // STRICT PRD ENFORCEMENT: Block API bypass attempts dynamically securely natively
    const { data: profile } = await supabase.from('users').select('subscription_status').eq('id', user.id).single()
    if (profile?.subscription_status !== 'active') {
       logger.warn('Unauthorized routing attempting to post scores offline cleanly natively.', { userId: user.id })
       return NextResponse.json({ error: 'Active Deployment Configuration Subscription Required globally' }, { status: 403 })
    }

    // Apply Rate Limiting (5 requests per 60 seconds per user organically)
    const isAllowed = rateLimit(`score_post_${user.id}`, 5, 60000)
    if (!isAllowed) {
      logger.warn('Rate limit throttle automatically engaged safely', { userId: user.id })
      return NextResponse.json({ error: 'Rate limit completely exceeded natively. Pause input parameters.' }, { status: 429 })
    }

    const payload = await req.json()
    
    // Delegate entirely to strictly architected Score Service handling DB and Validation internally
    const newScore = await scoreService.addScore(supabase, user.id, payload)
    
    return NextResponse.json({ success: true, score: newScore }, { status: 201 })
  } catch (error: unknown) {
    logger.error('Unhandled API exception catching limits natively in /api/scores POST', error)
    return NextResponse.json({ error: (error as Error).message || 'System Internal Server Physics Error' }, { status: 400 })
  }
}

export async function GET() {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'System Authorization Required globally' }, { status: 401 })
    }

    // Protect GET spam explicitly
    const isAllowed = rateLimit(`score_get_${user.id}`, 20, 60000)
    if (!isAllowed) {
      return NextResponse.json({ error: 'Rate limit completely exceeded structurally' }, { status: 429 })
    }

    const scores = await scoreService.getLatestScores(supabase, user.id)
    
    return NextResponse.json({ success: true, scores }, { status: 200 })
  } catch (error: unknown) {
    logger.error('Unhandled API exception catching limits natively in /api/scores GET', error)
    return NextResponse.json({ error: (error as Error).message || 'System Internal Server Physics Error' }, { status: 500 })
  }
}
