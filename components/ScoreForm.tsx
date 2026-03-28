'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Target, Calendar, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
type ScoreItem = { id: string; score: number; date: string }

export default function ScoreForm({ onScoreOptimistic }: { onScoreOptimistic: (score: ScoreItem) => void }) {
  const [score, setScore] = useState<number | ''>('')
  const [date, setDate] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // 1. Client-Side Defensive Mapping Native
    if (score === '' || score < 1 || score > 45) {
      toast.error('System validation refused parameter.', {
         description: 'Score bounded constraints specifically require explicit 1-45 integers.',
      });
      return
    }

    if (!date) {
      toast.warning('Timestamp parameter missing.', { description: 'Reference is structurally required natively.' })
      return
    }

    // 2. Validate against future dates locally for immediate feedback 
    const inputDate = new Date(date)
    const today = new Date()
    today.setHours(23, 59, 59, 999)
    if (inputDate > today) {
       toast.error('Temporal physics violation natively intercepted.', { description: 'Date sequences cannot natively exist mathematically into the future.' })
       return
    }

    setLoading(true)
    const loadingToastId = toast.loading('Initiating secure bounds into the database mathematically...')

    try {
      // 3. Dispatch to secure backend service 
      const res = await fetch('/api/scores', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ score: Number(score), date }),
      })

      const data = await res.json()

      if (!res.ok) {
         throw new Error(data.error || 'Fatal API mapping explicitly failed logging bounds.')
      }

      // 4. Clean UX resolution (Success Toast + Input wipe)
      toast.success('Matrix Sync Successful natively.', { 
         id: loadingToastId,
         description: `Score limit ${data.score.score} appended organically safely.` 
      })
      
      // 5. Fire Optimistic UI handler mapping locally instantly bypassing server roundtrip organically
      onScoreOptimistic(data.score)

      setScore('')
      setDate('')
      
      // Background revalidation natively tracking global bounds passively
      router.refresh()
    } catch (err: unknown) {
      toast.error('System execution explicitly failed natively', { 
         id: loadingToastId,
         description: (err as Error).message 
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden relative"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-50 to-transparent blur-2xl rounded-full -mr-16 -mt-16 pointer-events-none" />
      
      <div className="flex items-center gap-3 mb-8 relative">
        <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-xl shrink-0 shadow-sm">
          <Target className="w-5 h-5 text-indigo-600" />
        </div>
        <div>
           <h3 className="text-xl font-bold text-gray-900 tracking-tight">Log Interaction Variable</h3>
           <p className="mt-0.5 text-xs text-gray-500 font-medium tracking-wide">Record mathematical parameters explicitly cleanly bounded cleanly from 1 to 45.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
           <div>
              <label htmlFor="score" className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Matrix Output Array</label>
              <input
                 id="score"
                 type="number"
                 min="1"
                 max="45"
                 value={score}
                 onChange={(e) => setScore(e.target.value === '' ? '' : parseInt(e.target.value))}
                 className="block w-full h-14 rounded-xl border-gray-200 bg-gray-50 shadow-inner px-4 text-gray-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 font-mono text-xl transition-all"
                 placeholder="e.g. 34"
                 disabled={loading}
              />
           </div>

           <div>
              <label htmlFor="date" className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                 Session Timespace
              </label>
              <div className="relative border border-gray-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-indigo-100 focus-within:border-indigo-500 transition-all shadow-inner bg-gray-50 flex items-center h-14 cursor-pointer">
                 <div className="pl-4 pr-3 text-indigo-400">
                    <Calendar className="w-5 h-5" />
                 </div>
                 <input
                   id="date"
                   type="date"
                   value={date}
                   onChange={(e) => setDate(e.target.value)}
                   className="block w-full h-full bg-transparent border-none px-1 text-gray-900 focus:ring-0 sm:text-sm font-bold outline-none cursor-pointer"
                   disabled={loading}
                 />
              </div>
           </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={loading}
          className="w-full h-14 mt-4 flex justify-center items-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-black text-white shadow-[0_4px_14px_0_rgba(79,70,229,0.39)] hover:bg-indigo-700 hover:shadow-[0_6px_20px_rgba(79,70,229,0.23)] focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest gap-2"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Append Secure Entry Boundary'}
        </motion.button>
      </form>
    </motion.div>
  )
}
