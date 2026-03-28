'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export async function login(formData: FormData) {
  // 1. Establish secure explicitly generated Server Client tracking
  const supabase = await createClient()

  // 2. Safely extract Form mappings
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  // 3. Structural validation implicitly preventing undefined strings
  if (!email || !password) {
     console.error('Authentication Error: Missing email or password params directly inside action.')
     redirect('/login?message=Email and Password are mathematically required.')
  }

  // 4. Fire explicit validation sequence internally
  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    // 5. Explicitly log the exact bounds failure preventing hardcoded swallowing
    console.error('Supabase signInWithPassword Execution Status Error:', error.message)
    // 6. Pipe explicit error bounds natively to the user boundary dynamically
    redirect(`/login?message=${encodeURIComponent(error.message)}`)
  }

  // 7. Flush Layout and cleanly redirect securely
  revalidatePath('/', 'layout')
  redirect('/dashboard')
}

export async function signup(formData: FormData) {
  // 1. Establish Server Client mapping natively
  const supabase = await createClient()

  // 2. Map form limits explicitly
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) {
     console.error('Authentication Error: Missing email or password params directly inside signup.')
     redirect('/signup?message=Email and Password bounds are fundamentally required.')
  }

  // 3. Initiate internal secure signing sequence parameters
  const { error } = await supabase.auth.signUp({ email, password })

  if (error) {
    // 4. Log exact rejected reason tracking debugging explicitly
    console.error('Supabase signUp Execution Status Error:', error.message)
    redirect(`/signup?message=${encodeURIComponent(error.message)}`)
  }

  revalidatePath('/', 'layout')
  redirect('/dashboard')
}

export async function logout() {
  const supabase = await createClient()

  const { error } = await supabase.auth.signOut()

  if (error) {
    console.error('Supabase signOut Execution Status Error:', error.message)
    redirect(`/dashboard?message=${encodeURIComponent(error.message)}`)
  }

  revalidatePath('/', 'layout')
  redirect('/login')
}
