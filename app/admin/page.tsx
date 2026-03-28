import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import AdminDrawClient from '@/components/AdminDrawClient'
import { markWinnerPaid, toggleUserSubscription, addCharity, deleteCharity } from '@/app/actions/admin'

type DrawData = { id: string; created_at: string; numbers: number[] }
type WinnerData = { id: string; user_id: string; match_type: string; status: string; proof_url: string; users?: { email: string } | { email: string }[] | null }
type UserData = { id: string; email: string; subscription_status: string; contribution_percentage: number; charity_id: string }
type CharityData = { id: string; name: string; description: string; total_funds: number }

export default async function AdminPage(props: { searchParams: Promise<{ tab?: string }> }) {
  const searchParams = await props.searchParams;
  const tab = searchParams.tab || 'draws'
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // PRD Fix 1: Strictly enforce is_admin roles
  const { data: profile } = await supabase.from('users').select('is_admin').eq('id', user.id).single()
  
  if (!profile?.is_admin) {
    redirect('/dashboard') // Route physically shielded
  }

  // Segmenting logic dynamically generating array limits purely explicitly
  let draws: DrawData[] = []
  let winners: WinnerData[] = []
  let usersList: UserData[] = []
  let charitiesList: CharityData[] = []

  if (tab === 'draws') {
    const { data: d } = await supabase.from('draws').select('*').order('created_at', { ascending: false }).limit(20)
    draws = d || []
    
    // PRD Fix 2: Pull proof_url into view bounds
    const { data: w } = await supabase.from('winners').select(`id, match_type, status, proof_url, user_id, users ( email )`).order('created_at', { ascending: false }).limit(30)
    winners = w || []
  } else if (tab === 'users') {
    const { data: u } = await supabase.from('users').select('*').order('created_at', { ascending: false })
    usersList = u || []
  } else if (tab === 'charities') {
    const { data: c } = await supabase.from('charities').select('*').order('name', { ascending: true })
    charitiesList = c || []
  }

  return (
    <div className="min-h-screen bg-black flex flex-col py-12 px-4 sm:px-6 lg:px-8 selection:bg-indigo-500/30 overflow-hidden relative">
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="absolute w-[50rem] h-[50rem] bg-indigo-600/10 rounded-full blur-[120px] mix-blend-screen translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute w-[40rem] h-[40rem] bg-purple-600/10 rounded-full blur-[100px] mix-blend-screen -translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="max-w-7xl mx-auto w-full space-y-8 relative z-10">
        <div>
          <h2 className="text-4xl font-black text-white tracking-tighter">Command Center</h2>
          <p className="mt-2 text-xs font-bold uppercase tracking-widest text-indigo-400">Unified database management parsing globally securely.</p>
        </div>

        {/* Tab Navigation Logic routing inherently */}
        <div className="border border-white/10 bg-white/[0.02] backdrop-blur-3xl px-6 pt-4 rounded-3xl shadow-2xl flex flex-col items-start gap-4 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full" />
          
          <nav className="flex flex-wrap space-x-6 z-10 w-full border-b border-white/5" aria-label="Tabs">
            <Link
              href="/admin?tab=draws"
              className={`${
                tab === 'draws'
                  ? 'border-indigo-500 text-white font-black drop-shadow-[0_0_10px_rgba(99,102,241,0.5)]'
                  : 'border-transparent text-gray-500 hover:border-white/20 hover:text-gray-300 font-bold'
              } whitespace-nowrap border-b-2 py-4 px-2 text-sm uppercase tracking-widest transition-all`}
            >
              🎯 Targets & Yields
            </Link>
            <Link
              href="/admin?tab=users"
              className={`${
                tab === 'users'
                  ? 'border-indigo-500 text-white font-black drop-shadow-[0_0_10px_rgba(99,102,241,0.5)]'
                  : 'border-transparent text-gray-500 hover:border-white/20 hover:text-gray-300 font-bold'
              } whitespace-nowrap border-b-2 py-4 px-2 text-sm uppercase tracking-widest transition-all`}
            >
              👥 Global Nodes
            </Link>
            <Link
              href="/admin?tab=charities"
              className={`${
                tab === 'charities'
                  ? 'border-indigo-500 text-white font-black drop-shadow-[0_0_10px_rgba(99,102,241,0.5)]'
                  : 'border-transparent text-gray-500 hover:border-white/20 hover:text-gray-300 font-bold'
              } whitespace-nowrap border-b-2 py-4 px-2 text-sm uppercase tracking-widest transition-all`}
            >
              ❤️ Foundation Database
            </Link>
          </nav>
        </div>

        {/* --- DRAWS & WINNERS TAB CONTEXT --- */}
        {tab === 'draws' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <AdminDrawClient />

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">
              <div className="bg-white/[0.02] border border-white/5 rounded-3xl backdrop-blur-3xl shadow-2xl p-8 relative overflow-hidden group hover:border-white/10 transition-colors">
                <h3 className="text-xl font-black text-white tracking-widest uppercase mb-6 flex items-center gap-3">Historical Sequences</h3>
                {draws && draws.length > 0 ? (
                  <ul className="divide-y divide-white/5 border-t border-white/5">
                    {draws.map((d: DrawData) => (
                      <li key={d.id} className="py-4 flex justify-between items-center gap-4 hover:bg-white/[0.03] px-3 transition-colors rounded-xl">
                        <div>
                          <p className="text-sm font-bold text-gray-300 tracking-wide">
                            {new Date(d.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute:'2-digit' })}
                          </p>
                          <p className="text-[10px] text-indigo-400/60 font-mono tracking-widest mt-1 uppercase" title={d.id}>
                            ID: {d.id.split('-')[0]}
                          </p>
                        </div>
                        <div>
                          <span className="inline-flex items-center rounded-xl bg-indigo-500/10 px-4 py-2 text-[11px] font-black text-indigo-400 border border-indigo-500/20 shadow-sm tracking-widest">
                            {d.numbers.join('-')}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="py-10 text-center border-t border-dashed border-white/10 rounded-2xl bg-white/[0.01]">
                    <p className="text-sm text-gray-600 font-bold tracking-widest uppercase">No automated arrays generated yet.</p>
                  </div>
                )}
              </div>

              <div className="bg-white/[0.02] border border-white/5 rounded-3xl backdrop-blur-3xl shadow-2xl p-8 relative overflow-hidden group hover:border-white/10 transition-colors">
                <h3 className="text-xl font-black text-white tracking-widest uppercase mb-6">Computed Target Payees</h3>
                {winners && winners.length > 0 ? (
                  <ul className="divide-y divide-white/5 border-t border-white/5">
                    {winners.map((w: WinnerData) => (
                      <li key={w.id} className="py-4 flex justify-between items-center px-3 hover:bg-white/[0.03] transition-colors rounded-xl gap-4">
                        <div className="flex-1 truncate">
                          <p className="text-sm font-bold text-white tracking-wide truncate">
                            {Array.isArray(w.users) ? w.users[0]?.email : w.users?.email || w.user_id.split('-')[0]}
                          </p>
                          <div className="text-[10px] mt-1.5 font-black tracking-widest flex items-center gap-2 uppercase">
                            <span className="text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/20">{w.match_type} Matrix</span>
                            <span className={w.status === 'paid' ? 'text-emerald-400' : w.status === 'rejected' ? 'text-red-400' : 'text-orange-400'}>[{w.status}]</span>
                          </div>
                        </div>
                        
                        {/* PRD Fix 2: Proof Verification Hooks */}
                        <div className="shrink-0 flex items-center justify-center gap-2">
                          {w.status === 'verifying' && w.proof_url ? (
                            <>
                              <a href={w.proof_url} target="_blank" className="text-[10px] text-indigo-400 border border-indigo-500/30 px-3 py-2 rounded-xl hover:bg-indigo-500/10 transition-all uppercase tracking-widest text-center flex items-center justify-center">
                                View Proof
                              </a>
                              <form action={markWinnerPaid} className="flex gap-2">
                                <input type="hidden" name="winnerId" value={w.id} />
                                <input type="hidden" name="actionType" value="approve" />
                                <button type="submit" className="text-[10px] bg-emerald-500 text-black font-black px-3 py-2 rounded-xl transition-all uppercase tracking-widest hover:bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.3)] cursor-pointer">
                                  Approve
                                </button>
                              </form>
                              <form action={markWinnerPaid}>
                                <input type="hidden" name="winnerId" value={w.id} />
                                <input type="hidden" name="actionType" value="reject" />
                                <button type="submit" className="text-[10px] bg-red-500/20 text-red-400 font-black px-3 py-2 rounded-xl transition-all uppercase tracking-widest hover:bg-red-500/40 border border-red-500/30 cursor-pointer">
                                  Reject
                                </button>
                              </form>
                            </>
                          ) : w.status === 'pending' ? (
                             <span className="text-[10px] bg-white/5 text-gray-500 font-black px-4 py-2.5 rounded-xl border border-white/5 tracking-widest uppercase">
                              Awaiting Submission
                            </span>
                          ) : w.status === 'paid' ? (
                            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-black px-4 py-2.5 rounded-xl border border-emerald-500/30 tracking-widest uppercase shadow-[0_0_10px_rgba(52,211,153,0.1)]">
                              SETTLED ✔
                            </span>
                          ) : (
                             <span className="text-[10px] bg-red-500/10 text-red-500 font-black px-4 py-2.5 rounded-xl border border-red-500/30 tracking-widest uppercase">
                              REJECTED ✖
                            </span>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="py-10 text-center border-t border-dashed border-white/10 rounded-2xl bg-white/[0.01]">
                    <p className="text-sm text-gray-600 font-bold tracking-widest uppercase">Target winners strictly await execution payloads.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* --- USERS TAB CONTEXT --- */}
        {tab === 'users' && (
          <div className="bg-white/[0.02] border border-white/5 rounded-3xl backdrop-blur-3xl shadow-2xl relative overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
             <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full mix-blend-screen pointer-events-none -translate-x-1/2 -translate-y-1/2"></div>
            <div className="p-8 border-b border-white/5 relative z-10">
              <h3 className="text-xl font-black text-white tracking-widest uppercase">Global Operations Matrix</h3>
            </div>
            <div className="overflow-x-auto relative z-10 pb-4">
              <table className="min-w-full divide-y divide-white/10">
                <thead className="bg-white/5">
                  <tr>
                    <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Identifiable Node Matrix</th>
                    <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Force Bounds</th>
                    <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Yield %</th>
                    <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Target Routing Key</th>
                    <th className="px-8 py-5 text-right text-[10px] font-black text-gray-400 uppercase tracking-widest">Privilege Hacks</th>
                  </tr>
                </thead>
                <tbody className="bg-transparent divide-y divide-white/5">
                  {usersList.map((u: UserData) => (
                    <tr key={u.id} className="hover:bg-white/[0.03] transition-colors">
                      <td className="px-8 py-5 whitespace-nowrap text-sm font-bold text-white tracking-wide">{u.email}</td>
                      <td className="px-8 py-5 whitespace-nowrap text-sm text-gray-400">
                        <span className={`inline-flex items-center rounded-lg px-3 py-1.5 text-[10px] font-black uppercase tracking-widest border ${
                          u.subscription_status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'
                        }`}>
                          {u.subscription_status}
                        </span>
                      </td>
                      <td className="px-8 py-5 whitespace-nowrap text-sm font-black text-indigo-300 tracking-tighter">{u.contribution_percentage}%</td>
                      <td className="px-8 py-5 whitespace-nowrap text-xs text-gray-500 font-mono tracking-widest">
                        {u.charity_id ? u.charity_id.substring(0,8) + '...' : 'NULL-MAPPING'}
                      </td>
                      <td className="px-8 py-5 whitespace-nowrap text-right text-sm font-medium">
                        <form action={toggleUserSubscription}>
                          <input type="hidden" name="userId" value={u.id} />
                          <input type="hidden" name="currentStatus" value={u.subscription_status} />
                          <button type="submit" className="text-black font-black text-[10px] uppercase tracking-widest bg-gray-300 hover:bg-white px-4 py-2.5 rounded-xl transition-all border border-transparent hover:border-white shadow-sm hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                            Override Status
                          </button>
                        </form>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* --- CHARITIES TAB CONTEXT --- */}
        {tab === 'charities' && (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="xl:col-span-1 bg-white/[0.02] border border-white/5 rounded-3xl backdrop-blur-3xl shadow-2xl p-8 relative overflow-hidden group hover:border-white/10 transition-colors">
               <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-gradient-to-b from-purple-500 to-indigo-500" />
              <h3 className="text-xl font-black text-white tracking-widest uppercase mb-8">Inject Foundation Setup</h3>
              <form action={addCharity} className="space-y-6 relative">
                <div>
                   <label htmlFor="name" className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Target Identity (Name)</label>
                  <input type="text" name="name" id="name" required className="mt-1 block w-full rounded-xl bg-black/40 border-white/10 text-white placeholder-gray-600 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-4 transition-all" placeholder="e.g. MSF Bound" />
                </div>
                <div>
                   <label htmlFor="description" className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Internal Payload Params</label>
                  <textarea name="description" id="description" rows={4} className="mt-1 block w-full rounded-xl bg-black/40 border-white/10 text-white placeholder-gray-600 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-4 transition-all" placeholder="Initiate target objectives..."></textarea>
                </div>
                <button type="submit" className="w-full bg-white text-black font-black py-4 px-4 rounded-xl text-xs transition-all tracking-widest uppercase hover:bg-gray-200 mt-4 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                  Force Push Organization
                </button>
              </form>
            </div>

            <div className="xl:col-span-2 bg-white/[0.02] border border-white/5 rounded-3xl backdrop-blur-3xl shadow-2xl overflow-hidden relative">
               <div className="p-8 border-b border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                 <h3 className="text-xl font-black text-white tracking-widest uppercase">Identifications Joined</h3>
                 <span className="bg-indigo-500/10 text-indigo-400 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-indigo-500/20 shadow-inner">
                    {charitiesList.length} Nodes Alive
                 </span>
               </div>
               <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-white/5">
                  <thead className="bg-white/5">
                    <tr>
                      <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Base Layout</th>
                      <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Escrow Target</th>
                      <th className="px-8 py-5 text-right text-[10px] font-black text-gray-400 uppercase tracking-widest">Protocol Rules</th>
                    </tr>
                  </thead>
                  <tbody className="bg-transparent divide-y divide-white/5">
                    {charitiesList.map((c: CharityData) => (
                      <tr key={c.id} className="hover:bg-white/[0.03] transition-colors">
                        <td className="px-8 py-6 text-sm font-bold text-white max-w-sm tracking-wide">
                          {c.name}
                          <div className="text-[11px] text-gray-500 font-medium line-clamp-2 mt-2 leading-relaxed">{c.description}</div>
                        </td>
                        <td className="px-8 py-6 whitespace-nowrap text-xl font-black text-emerald-400 tracking-tighter">${Number(c.total_funds).toLocaleString()}</td>
                        <td className="px-8 py-6 whitespace-nowrap text-right text-sm font-medium">
                          <form action={deleteCharity}>
                            <input type="hidden" name="charityId" value={c.id} />
                            <button type="submit" className="text-[10px] bg-red-500/10 text-red-500 font-black uppercase tracking-widest px-4 py-3 rounded-xl border border-red-500/20 hover:border-red-500/50 hover:bg-red-500/20 transition-all shadow-sm">
                              Purge Matrix
                            </button>
                          </form>
                        </td>
                      </tr>
                    ))}
                    {charitiesList.length === 0 && (
                      <tr>
                        <td colSpan={3} className="px-8 py-16 text-center text-xs font-black uppercase tracking-widest text-gray-600 bg-black/40">Zero Identifiers Loaded Globally.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
