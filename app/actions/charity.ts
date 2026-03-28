'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

export async function saveCharityPreferences(formData: FormData) {
  const charityId = formData.get('charityId') as string
  const percentageStr = formData.get('percentage') as string
  
  const percentage = parseInt(percentageStr, 10)

  // Explicit Backend Validation Enforcement asserting minimum bounds mathematically
  if (isNaN(percentage) || percentage < 10 || percentage > 100) {
    throw new Error('Contribution percentage must be strictly bounded between 10% and 100%.')
  }

  // Basic validation confirming charityId looks structurally identical to a UUID (Supabase requires valid UUID formatting)
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(charityId)) {
    throw new Error('Invalid Charity Database Reference Segment. Not a UUID.')
  }

  const supabase = await createClient()
  const { data: { user }, error: userError } = await supabase.auth.getUser()

  if (userError || !user) {
    redirect('/login')
  }

  // Persist directly into the users mapped profile exclusively
  const { error: updateError } = await supabase
    .from('users')
    .update({ 
      charity_id: charityId,
      contribution_percentage: percentage
    })
    .eq('id', user.id)

  if (updateError) {
    throw new Error('Database restriction failed to permanently log charity preferences.')
  }

  revalidatePath('/charities', 'page')
  redirect('/charities?success=true')
}
