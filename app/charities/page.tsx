import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import CharityForm from '@/components/CharityForm'
import { FadeInUp } from '@/components/MotionWrapper'

export default async function CharitiesPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Fetch all available charities directly executing standard matrix call
  const { data: charities, error } = await supabase
    .from('charities')
    .select('*')
    .order('name')
    
  if (error) {
    console.error('Fatal initialization error targeting charities sequence:', error)
  }

  // Fetch precisely defined user current preferences
  const { data: profile } = await supabase
    .from('users')
    .select('charity_id, contribution_percentage, subscription_status')
    .eq('id', user.id)
    .single()

  if (profile?.subscription_status !== 'active') {
    redirect('/subscribe')
  }

  return (
    <div className="min-h-screen bg-black flex flex-col py-16 px-4 sm:px-6 lg:px-8 selection:bg-pink-500/30 overflow-hidden relative">
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="absolute w-[40rem] h-[40rem] bg-pink-600/10 rounded-full blur-[120px] mix-blend-screen translate-x-1/4 -translate-y-1/4"></div>
        <div className="absolute w-[30rem] h-[30rem] bg-indigo-600/10 rounded-full blur-[100px] mix-blend-screen -translate-x-1/4 translate-y-1/4"></div>
      </div>

      <div className="max-w-5xl mx-auto w-full space-y-10 relative z-10">
        <FadeInUp>
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-4">Global Distribution Sequence</h2>
            <p className="text-sm md:text-base text-gray-400 max-w-2xl mx-auto font-medium tracking-wide">
              Visually route your payload contribution footprint seamlessly mapped natively. The platform physics enforces an absolute 10% minimum threshold automatically globally.
            </p>
          </div>
        </FadeInUp>

        <CharityForm 
          charities={charities || []} 
          currentSelection={profile?.charity_id || null} 
          currentPercentage={profile?.contribution_percentage || 10} 
        />
      </div>
    </div>
  )
}
