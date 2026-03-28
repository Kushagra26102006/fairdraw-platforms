import { createClient } from '@/lib/supabase/server'
import HeaderClient from '@/components/HeaderClient'

// Secure global Header Matrix statically verifying boundaries before hydration physically natively
export default async function Header() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  let isAdmin = false
  if (user) {
    const { data: profile } = await supabase.from('users').select('is_admin').eq('id', user.id).single()
    isAdmin = !!profile?.is_admin
  }

  return <HeaderClient user={user} isAdmin={isAdmin} />
}
