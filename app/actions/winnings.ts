'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function submitWinnerProof(formData: FormData) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    throw new Error('Unauthorized Access Object')
  }

  const winnerId = formData.get('winnerId') as string
  const proofUrl = formData.get('proofUrl') as string

  if (!winnerId || !proofUrl) {
    throw new Error('Payload requires explicit routing ID and image verification URL natively.')
  }

  // Update explicitly bound entirely logically natively securely
  const { error } = await supabase
    .from('winners')
    .update({ 
      proof_url: proofUrl,
      status: 'verifying' 
    })
    .eq('id', winnerId)
    .eq('user_id', user.id) // Security constraint ensuring only owners can submit

  if (error) {
    throw new Error('Fatal routing execution updating structural limits.')
  }

  revalidatePath('/dashboard')
  revalidatePath('/admin')
}
