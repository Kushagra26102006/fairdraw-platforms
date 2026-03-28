'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

export async function subscribeToPlan(formData: FormData) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const plan = formData.get('plan') as string // 'monthly' | 'yearly'
  const supabase = await createClient()

  const { data: { user }, error: userError } = await supabase.auth.getUser()

  if (userError || !user) {
    redirect('/login')
  }

  // Simulate remote API/payment gateway delay
  await new Promise(resolve => setTimeout(resolve, 1500))

  // Update subscription status in public.users to active
  const { error: updateError } = await supabase
    .from('users')
    .update({ subscription_status: 'active' })
    .eq('id', user.id)

  if (updateError) {
    throw new Error('Could not verify or establish subscription status on the server.')
  }

  // Clear caches ensuring they see the updated status
  revalidatePath('/', 'layout')
  redirect('/dashboard')
}
