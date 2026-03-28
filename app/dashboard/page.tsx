import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { logout } from '@/app/actions/auth'
import { submitWinnerProof } from '@/app/actions/winnings'
import ScoreManager from '@/components/ScoreManager'
import Link from 'next/link'
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/MotionWrapper'
import { Heart, Trophy, LogOut, Link as LinkIcon } from 'lucide-react'
import { scoreService } from '@/lib/services/scoreService'

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user) {
    redirect('/login')
  }

  const { data: profile } = await supabase
    .from('users')
    .select(`
      subscription_status,
      contribution_percentage,
      charities ( name )
    `)
    .eq('id', user.id)
    .single()

  const scores = await scoreService.getLatestScores(supabase, user.id)

  const { data: winnings } = await supabase
    .from('winners')
    .select(`
      id,
      match_type,
      status,
      created_at,
      draws ( numbers )
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(5)

  const isSubscribed = profile?.subscription_status === 'active'

  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col py-10 px-4 sm:px-6 lg:px-8 selection:bg-indigo-500/30 overflow-hidden relative">
      <div className="max-w-7xl mx-auto w-full space-y-8 relative z-10">
        
        {/* Top Navigation / Secure Header Panel */}
        <FadeInUp>
          <div className="bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-5 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-50 to-transparent rounded-bl-full pointer-events-none" />
            <div className="text-center sm:text-left relative z-10">
              <h2 className="text-3xl font-black text-gray-900 tracking-tighter">Command Center</h2>
              <p className="mt-1 text-sm text-gray-500 font-medium tracking-wide">
                Welcome back, <span className="font-bold text-indigo-600">{user.email}</span>
              </p>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-4 relative z-10">
              <span className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-[10px] font-black tracking-widest uppercase shadow-sm border ${
                isSubscribed ? 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-1 ring-emerald-600/10' : 'bg-red-50 text-red-700 border-red-200 ring-1 ring-red-600/10'
              }`}>
                {isSubscribed ? <><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse border border-emerald-600" /> Active Sync</> : <><span className="w-2 h-2 rounded-full bg-red-500 border border-red-600" /> Offline</>}
              </span>
              <form action={logout}>
                <button
                  type="submit"
                  className="group flex items-center gap-2 py-2.5 px-5 border border-gray-200 rounded-xl shadow-sm text-xs font-black text-gray-600 uppercase tracking-widest bg-white hover:bg-red-50 hover:text-red-700 hover:border-red-200 transition-all cursor-pointer"
                >
                  Sign out <LogOut className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </FadeInUp>

        {/* Holistic Dashboard Grid Container matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-7">
            <ScoreManager initialScores={scores || []} />
          </div>

          <div className="lg:col-span-5 space-y-8">
            
            <FadeInUp delay={0.25}>
              <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-900 p-8 rounded-3xl shadow-[0_20px_40px_rgba(79,70,229,0.2)] text-white overflow-hidden relative group">
                <div className="absolute top-0 right-0 -mr-8 -mt-8 w-48 h-48 rounded-full bg-white opacity-10 blur-3xl group-hover:opacity-20 transition-opacity"></div>
                
                <div className="flex items-center gap-3 mb-2">
                  <Heart className="w-6 h-6 text-pink-300 drop-shadow-md" />
                  <h3 className="text-2xl font-black tracking-tight drop-shadow-sm">Charitable Impact</h3>
                </div>
                <p className="text-indigo-100 text-[13px] mb-8 max-w-[90%] font-medium leading-relaxed">Your explicitly customized automated footprint directly distributing sequence value globally.</p>
                
                <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-md border border-white/20 shadow-inner">
                  <div className="text-[10px] font-black text-indigo-200 uppercase tracking-widest mb-1.5 opacity-90 drop-shadow-sm">Targeted Cause Array</div>
                  <div className="text-xl font-bold truncate tracking-wide text-white drop-shadow-md">
                     {/* @ts-expect-error: Resolving rigid dynamic joins mapping arrays inside tuples natively cleanly */}
                     {profile?.charities?.name || 'No Cause Bound Globally'}
                  </div>
                  
                  <div className="mt-6 text-[10px] font-black text-indigo-200 uppercase tracking-widest mb-1.5 opacity-90 drop-shadow-sm">Algorithm Yield Percentage</div>
                  <div className="flex items-end gap-1.5 leading-none">
                    <span className="text-5xl font-black tracking-tighter leading-none drop-shadow-lg">{profile?.contribution_percentage || 10}</span>
                    <span className="text-indigo-200 text-2xl font-bold leading-none mb-1 drop-shadow-md">%</span>
                  </div>
                </div>
                
                <div className="mt-8">
                  <Link href="/charities" className="inline-flex w-full items-center justify-center rounded-xl bg-white px-5 py-4 text-[10px] font-black text-indigo-600 shadow-[0_8px_20px_rgba(0,0,0,0.15)] hover:bg-gray-50 hover:scale-[1.02] active:scale-[0.98] transition-all uppercase tracking-widest border border-indigo-100">
                    Remap Configuration Logic
                  </Link>
                </div>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.35}>
              <div className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 relative">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-3 bg-yellow-50 rounded-xl border border-yellow-100">
                    <Trophy className="w-5 h-5 text-yellow-600" />
                  </div>
                  <h3 className="text-xl font-black text-gray-900 tracking-tight">Algorithm Rewards</h3>
                </div>
                <p className="text-xs font-medium text-gray-500 mb-8 pb-5 border-b border-gray-100 tracking-wide">Historical lottery alignments structurally aggregated safely.</p>
                
                {winnings && winnings.length > 0 ? (
                  <StaggerContainer className="space-y-4">
                    {winnings.map((win: { id: string; match_type: string; status: string; created_at: string }) => (
                      <StaggerItem key={win.id} className="p-5 rounded-2xl border border-gray-100 bg-white hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/10 transition-all group relative overflow-hidden flex flex-col justify-between min-h-[140px]">
                        <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-yellow-400 to-orange-400"></div>
                        <div className="flex justify-between items-start pl-3 gap-2">
                           <div className="w-full">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">
                              {new Date(win.created_at).toLocaleDateString()}
                            </p>
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full">
                              <span className="text-lg font-black text-gray-900 tracking-tight">{win.match_type} Matrices Hit</span>
                              <span className={`inline-flex items-center rounded-lg px-3 py-1.5 text-[10px] font-black uppercase tracking-widest shadow-sm border ${
                                win.status === 'paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 
                                win.status === 'rejected' ? 'bg-red-50 text-red-700 border-red-200' :
                                win.status === 'verifying' ? 'bg-indigo-50 text-indigo-700 border-indigo-200' :
                                'bg-orange-50 text-orange-700 border-orange-200'
                              }`}>
                                {win.status}
                              </span>
                            </div>
                           </div>
                        </div>
                        
                        <div className="mt-5 pl-3 border-t border-gray-50 pt-4 w-full">
                           {win.status === 'pending' || win.status === 'rejected' ? (
                             <form action={submitWinnerProof} className="flex gap-2 w-full relative">
                               <input type="hidden" name="winnerId" value={win.id} />
                               <div className="relative flex-1 group/input">
                                  <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-gray-400 group-focus-within/input:text-indigo-500 transition-colors">
                                    <LinkIcon className="w-3 h-3" />
                                  </div>
                                  <input 
                                    type="url" 
                                    name="proofUrl" 
                                    className="w-full h-9 pl-8 pr-2 text-[10px] tracking-widest rounded-lg border border-gray-200 font-bold bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all placeholder:text-gray-400 outline-none" 
                                    placeholder="PASTE PROOF URL (IMGUR/DRIVE)..."
                                    required
                                  />
                               </div>
                               <button type="submit" className="shrink-0 cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm border border-indigo-700 rounded-lg px-4 h-9 text-[10px] font-black tracking-widest uppercase transition-colors">
                                 Submit
                               </button>
                             </form>
                           ) : win.status === 'verifying' ? (
                              <div className="w-full text-center py-2 bg-indigo-50/50 rounded-lg border border-indigo-100">
                                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600">Proof Locked — Awaiting Administrator</span>
                              </div>
                           ) : (
                              <div className="pl-3 text-[10px] font-black text-gray-400 flex flex-col uppercase tracking-widest">
                                <span className="text-gray-500 mb-1">Computed Yield Map Locked</span>
                                <span className="font-black text-emerald-600">Fund Safely Transacted Globally</span>
                              </div>
                           )}
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                ) : (
                  <div className="text-center py-10 bg-gray-50/50 rounded-2xl border border-gray-200 border-dashed">
                    <Trophy className="w-10 h-10 text-gray-300 mx-auto mb-3 grayscale opacity-50" />
                    <h4 className="text-sm font-bold text-gray-900">No Winnings Computed Yet</h4>
                    <p className="text-xs text-gray-500 mt-2 max-w-[220px] mx-auto leading-relaxed font-medium tracking-wide">System requires accurately mapped 5-score clusters recorded safely.</p>
                  </div>
                )}
              </div>
            </FadeInUp>

          </div>
        </div>
      </div>
    </div>
  )
}
