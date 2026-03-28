'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function deleteScoreAction(scoreId: string) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    throw new Error('System authorization physically required natively.')
  }

  // Explicitly ensure the deleting user universally owns the requested array payload cleanly
  const { error } = await supabase
    .from('scores')
    .delete()
    .eq('id', scoreId)
    .eq('user_id', user.id)

  if (error) {
    throw new Error('Database transaction explicitly failed isolating deletion structures.')
  }

  revalidatePath('/dashboard')
}
