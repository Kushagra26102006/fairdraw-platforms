'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { SupabaseClient } from '@supabase/supabase-js'

// Strict RBAC mapping enforcing `is_admin = true` inside `public.users` structurally globally.
async function verifyAdminAccess(supabase: SupabaseClient, userId: string) {
  const { data: profile } = await supabase.from('users').select('is_admin').eq('id', userId).single()
  if (!profile?.is_admin) throw new Error('System Execution Denied: Explicit Administrator Privilege Level Required.')
}

export async function markWinnerPaid(formData: FormData) {
  const winnerId = formData.get('winnerId') as string
  const actionType = formData.get('actionType') as string // 'approve' | 'reject' (added explicitly for Proof PRD)
  const supabase = await createClient()

  // Authenticate operation securely
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized Access')
  await verifyAdminAccess(supabase, user.id)

  const newStatus = actionType === 'reject' ? 'rejected' : 'paid'

  const { error } = await supabase
    .from('winners')
    .update({ status: newStatus })
    .eq('id', winnerId)

  if (error) throw new Error(error.message)
  revalidatePath('/admin')
  revalidatePath('/dashboard')
}

export async function toggleUserSubscription(formData: FormData) {
  const userId = formData.get('userId') as string
  const currentStatus = formData.get('currentStatus') as string
  const newStatus = currentStatus === 'active' ? 'inactive' : 'active'
  
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized Access')
  await verifyAdminAccess(supabase, user.id)

  const { error } = await supabase
    .from('users')
    .update({ subscription_status: newStatus })
    .eq('id', userId)

  if (error) throw new Error(error.message)
  revalidatePath('/admin')
}

export async function addCharity(formData: FormData) {
  const name = formData.get('name') as string
  const description = formData.get('description') as string
  
  if (!name) throw new Error('System logically requires strict naming identifiers.')

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized Access')
  await verifyAdminAccess(supabase, user.id)

  const { error } = await supabase
    .from('charities')
    .insert({ name, description })

  if (error) throw new Error(error.message)
  revalidatePath('/admin')
  revalidatePath('/charities')
}

export async function deleteCharity(formData: FormData) {
  const charityId = formData.get('charityId') as string
  
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized Access')
  await verifyAdminAccess(supabase, user.id)

  const { error } = await supabase
    .from('charities')
    .delete()
    .eq('id', charityId)
  
  if (error) throw new Error(error.message)
  revalidatePath('/admin')
  revalidatePath('/charities')
}
