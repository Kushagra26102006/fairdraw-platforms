import { SupabaseClient } from '@supabase/supabase-js';
import { z } from 'zod';
import { logger } from '../utils/logger';

// 1. Zod Implementation executing mathematical bounds reliably natively
const ScoreSchema = z.object({
  score: z.number().int().min(1).max(45),
  date: z.string().refine((val) => {
    const inputDate = new Date(val);
    const today = new Date();
    // Neutralize time bounding identically securely filtering local UTC shifts
    today.setHours(23, 59, 59, 999);
    return inputDate <= today;
  }, { message: "Dates mapped mathematically into the future inherently violate logging physics." }),
});

export const scoreService = {
  /**
   * Insert array natively binding strict validations explicitly enforcing rolling limit constraint safely
   */
  async addScore(supabase: SupabaseClient, userId: string, payload: { score: number; date: string }) {
    // Stage 1: Absolute Form Limits mapping securely
    const parsed = ScoreSchema.safeParse(payload);
    if (!parsed.success) {
      logger.warn('Enterprise Validation Refused Payload', { userId, issues: parsed.error.issues });
      throw new Error(parsed.error.issues[0].message);
    }

    const { score, date } = parsed.data;
    logger.info('Initializing atomic insertion matrix', { userId, score, date });

    // Stage 2: Database Injection bounds
    const { data: newScore, error: insertError } = await supabase
      .from('scores')
      .insert({ user_id: userId, score, date })
      .select()
      .single();

    if (insertError) {
      logger.error('Database Insertion Failure', insertError, { userId });
      throw new Error('Database insertion functionally failed. ' + insertError.message);
    }

    // Stage 3: Atomic Offset Pruning directly targeting the index bounds uniquely
    // Fetches any scores beyond the tightly mapped 5th position explicitly
    const { data: scoresToRemove, error: fetchError } = await supabase
      .from('scores')
      .select('id')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .range(5, 100); 

    if (fetchError) {
      logger.error('Failed sweeping offset scores explicitly', fetchError, { userId });
      // Non-fatal, new score exists globally natively. Pruning sweeps identically later.
      return newScore; 
    }

    if (scoresToRemove && scoresToRemove.length > 0) {
      const idsToDelete = scoresToRemove.map(s => s.id);
      const { error: deleteError } = await supabase
        .from('scores')
        .delete()
        .in('id', idsToDelete);
        
      if (deleteError) {
         logger.error('Failed purging overflow sequences permanently', deleteError, { userId, idsToDelete });
      } else {
         logger.info('Cleaned tracking payload cleanly safely limits applied', { userId, purged: idsToDelete.length });
      }
    }

    return newScore;
  },

  /**
   * Retrieves strictly formatted arrays enforcing indexing natively organically
   */
  async getLatestScores(supabase: SupabaseClient, userId: string) {
    logger.info('Fetching global offset tracks efficiently', { userId });
    
    // Explicitly targets the index `idx_scores_user_created` cleanly natively fetching just requirements
    const { data, error } = await supabase
      .from('scores')
      .select('id, score, date, created_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(5);

    if (error) {
       logger.error('Failed resolving offset sequence mapping queries', error, { userId });
       throw new Error('Execution database query failure globally');
    }

    return data || [];
  }
};
