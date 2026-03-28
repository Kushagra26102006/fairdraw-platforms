import { subscribeToPlan } from '@/app/actions/subscription'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/MotionWrapper'
import { CheckCircle2, ShieldCheck, Zap } from 'lucide-react'
import Link from 'next/link'

export default async function SubscribePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Verify baseline system status bounds
  const { data: profile } = await supabase
    .from('users')
    .select('subscription_status')
    .eq('id', user.id)
    .single()

  if (profile?.subscription_status === 'active') {
    redirect('/dashboard') 
  }

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center py-20 px-4 sm:px-6 lg:px-8 selection:bg-purple-500/30 overflow-hidden relative">
      {/* Background Physics bounding interactive layout rendering */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="absolute w-[40rem] h-[40rem] bg-indigo-600/10 rounded-full blur-[120px] mix-blend-screen translate-x-1/3 -translate-y-1/4"></div>
        <div className="absolute w-[35rem] h-[35rem] bg-purple-600/10 rounded-full blur-[100px] mix-blend-screen -translate-x-1/3 translate-y-1/4"></div>
      </div>

      <div className="max-w-5xl w-full relative z-10">
        <FadeInUp>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-4">Select Deployment Configuration</h2>
            <p className="text-sm md:text-base text-gray-400 max-w-2xl mx-auto font-medium tracking-wide">
              Activate your platform node to log scoring arrays and mathematically integrate with charitable payout boundaries dynamically.
            </p>
          </div>
        </FadeInUp>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Base / Monthly Tier */}
          <StaggerItem className="relative flex flex-col bg-white/[0.02] border border-white/10 rounded-[2.5rem] p-8 md:p-10 backdrop-blur-3xl shadow-2xl transition-all hover:border-white/20">
            <div className="mb-8">
              <h3 className="text-lg font-black text-white uppercase tracking-widest mb-2">Rolling Base</h3>
              <p className="text-gray-500 text-sm font-medium">Standard monthly execution limits.</p>
            </div>
            <div className="mb-8 flex items-baseline gap-2">
              <span className="text-5xl font-black text-white tracking-tighter">$10</span>
              <span className="text-gray-500 font-bold">/mo</span>
            </div>
            
            <ul className="space-y-4 mb-10 flex-1">
              {['Full Dashboard Bounds', 'Log Array Metrics', 'Active Physics Sync'].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-medium text-gray-300">
                  <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            <form action={subscribeToPlan} className="mt-auto">
              <input type="hidden" name="plan" value="monthly" />
              <button
                type="submit"
                className="w-full cursor-pointer relative flex items-center justify-center h-14 rounded-xl bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest text-sm hover:bg-white/10 transition-colors shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                Initiate Sequence
              </button>
            </form>
          </StaggerItem>

          {/* Premium / Yearly Tier */}
          <StaggerItem className="relative flex flex-col bg-purple-900/10 border border-purple-500/30 rounded-[2.5rem] p-8 md:p-10 backdrop-blur-3xl shadow-[0_0_50px_rgba(147,51,234,0.1)] transition-all hover:border-purple-500/50 hover:shadow-[0_0_60px_rgba(147,51,234,0.2)] lg:-mt-4 lg:mb-[-1rem]">
            <div className="absolute -top-4 inset-x-0 flex justify-center">
               <span className="bg-purple-600 border border-purple-400 shadow-[0_0_20px_rgba(147,51,234,0.5)] text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full flex items-center gap-1.5">
                  <Zap className="w-3 h-3" /> Maximum Yield Array
               </span>
            </div>
            
            <div className="mb-8">
              <h3 className="text-lg font-black text-purple-200 uppercase tracking-widest mb-2">Annual Vertex</h3>
              <p className="text-purple-300/60 text-sm font-medium">Billed annually, bypass configuration limits.</p>
            </div>
            <div className="mb-8 flex items-baseline gap-2">
              <span className="text-5xl font-black text-white tracking-tighter">$100</span>
              <span className="text-purple-300/60 font-bold">/yr</span>
            </div>
            
            <ul className="space-y-4 mb-10 flex-1">
              {['Everything in Rolling Base', 'Unlimited Metrics Map', 'Priority Queue Execution', 'Save 16% Annually'].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-medium text-purple-200">
                  <ShieldCheck className="w-5 h-5 text-purple-400 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            <form action={subscribeToPlan} className="mt-auto">
              <input type="hidden" name="plan" value="yearly" />
              <button
                type="submit"
                className="cursor-pointer w-full relative flex items-center justify-center h-14 rounded-xl bg-purple-600 text-white font-black uppercase tracking-widest text-sm hover:bg-purple-500 shadow-[0_0_20px_rgba(147,51,234,0.4)] transition-all focus:ring-2 focus:ring-purple-400 outline-none"
              >
                Deploy Maximum Bound
              </button>
            </form>
          </StaggerItem>
        </StaggerContainer>
        
        <FadeInUp delay={0.4}>
          <div className="text-center mt-12">
            <Link href="/" className="text-xs font-black text-gray-600 uppercase tracking-widest hover:text-white transition-colors">
              Abort and return to Core Matrix
            </Link>
          </div>
        </FadeInUp>
      </div>
    </div>
  )
}
