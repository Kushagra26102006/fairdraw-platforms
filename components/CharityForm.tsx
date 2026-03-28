'use client'

import { useState } from 'react'
import { saveCharityPreferences } from '@/app/actions/charity'
import { StaggerContainer, StaggerItem, FadeInUp } from './MotionWrapper'
import { toast, Toaster } from 'sonner'
import { Target, Heart, ArrowRight } from 'lucide-react'

type Charity = {
  id: string
  name: string
  description: string
  total_funds: number
}

interface CharityFormProps {
  charities: Charity[]
  currentSelection: string | null
  currentPercentage: number
}

export default function CharityForm({ charities, currentSelection, currentPercentage }: CharityFormProps) {
  const [selectedCharity, setSelectedCharity] = useState<string>(currentSelection || '')
  const [percentage, setPercentage] = useState<number>(currentPercentage || 10)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!selectedCharity) {
      toast.error('System Validation Refused', { description: 'You must select exactly one Target Cause Array to allocate matrix tracking globally.' })
      return
    }
    
    if (percentage < 10 || percentage > 100) {
      toast.error('Physics Boundary Error', { description: 'Scale logic must visually clamp precisely between 10% and 100% locally.' })
      return
    }

    setLoading(true)
    const toastId = toast.loading('Syncing distribution parameters securely...')
    
    try {
      const formData = new FormData()
      formData.append('charityId', selectedCharity)
      formData.append('percentage', percentage.toString())
      
      await saveCharityPreferences(formData)
      toast.success('Database Limits Aligned', { id: toastId, description: 'Charitable Footprint distribution mathematically secured entirely.' })
    } catch (err: unknown) {
      toast.error('Payload Submission Failed', { id: toastId, description: (err as Error).message || 'Fatal operation generating user constraints.' })
    } finally {
       setLoading(false)
    }
  }

  if (charities.length === 0) {
    return (
      <FadeInUp>
        <div className="bg-white/[0.02] border border-white/5 p-8 text-center rounded-[2rem] shadow-2xl backdrop-blur-3xl">
          <Heart className="w-10 h-10 text-pink-500/50 mx-auto mb-4 grayscale" />
          <h3 className="text-sm font-black text-white tracking-widest uppercase">Zero Target Arrays Initialized</h3>
          <p className="text-gray-500 mt-2 text-xs font-bold uppercase tracking-widest">Connect your Supabase admin limits structurally.</p>
        </div>
      </FadeInUp>
    )
  }

  return (
    <>
      <Toaster position="bottom-right" richColors theme="dark" />
      <form onSubmit={handleSubmit} className="space-y-12 relative w-full">
        
        {/* Selection Grid */}
        <div>
          <FadeInUp delay={0.2}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-pink-500/10 rounded-xl border border-pink-500/20">
                <Target className="w-5 h-5 text-pink-400" />
              </div>
              <h3 className="text-xl font-black text-white tracking-tight">Active Matrix Targets</h3>
            </div>
          </FadeInUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {charities.map((charity) => {
              const isSelected = selectedCharity === charity.id
              return (
                <StaggerItem 
                  key={charity.id}
                  onClick={() => setSelectedCharity(charity.id)}
                  className={`cursor-pointer p-6 rounded-[2rem] border transition-all transform hover:-translate-y-1 ${
                    isSelected 
                      ? 'border-pink-500 bg-pink-500/10 shadow-[0_0_30px_rgba(236,72,153,0.15)] ring-1 ring-pink-500' 
                      : 'border-white/5 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <h4 className={`text-lg font-black tracking-tight ${isSelected ? 'text-white' : 'text-gray-300'}`}>{charity.name}</h4>
                    <div className={`h-6 w-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${isSelected ? 'border-pink-500' : 'border-gray-600'}`}>
                      {isSelected && <span className="h-2.5 w-2.5 rounded-full bg-pink-500 shadow-[0_0_10px_#ec4899]"></span>}
                    </div>
                  </div>
                  <p className="text-sm text-gray-400 font-medium leading-relaxed line-clamp-3 mb-6">{charity.description}</p>
                  
                  <div className="mt-auto inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-emerald-400 bg-emerald-400/10 px-3 py-2 rounded-lg border border-emerald-400/20 shadow-sm">
                     <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                     </span>
                     Accumulated: ${Number(charity.total_funds).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </div>

        {/* Global Distribution Logic */}
        <FadeInUp delay={0.4}>
          <div className="bg-white/[0.02] p-8 md:p-10 rounded-[2.5rem] border border-white/5 shadow-2xl backdrop-blur-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-40 h-40 bg-gradient-to-br from-indigo-500/20 to-pink-500/20 blur-3xl pointer-events-none rounded-full" />
            
            <h3 className="text-xl font-black text-white tracking-tight mb-2">Algorithm Distribution Scale (%)</h3>
            <p className="text-sm text-gray-400 mb-8 font-medium">Dictate precisely what proportional fraction calculates automatically from standard limits securely natively.</p>
            
            <div className="flex flex-col md:flex-row items-center gap-8 bg-black/40 p-6 md:p-8 rounded-[2rem] border border-white/5">
              <input 
                title="Donation Percentage"
                type="range" 
                min="10" 
                max="100" 
                step="5"
                value={percentage} 
                onChange={(e) => setPercentage(Number(e.target.value))} 
                className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-indigo-500 select-none shadow-inner tracking-widest"
              />
              <div className="shrink-0 font-mono text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-400 w-[140px] text-center drop-shadow-sm">
                {percentage}%
              </div>
            </div>

            <div className="pt-10 flex justify-end">
              <button
                type="submit"
                disabled={loading || !selectedCharity}
                className="group w-full md:w-auto flex items-center justify-center gap-3 bg-white text-black font-black py-4 px-10 rounded-xl shadow-[0_0_30px_rgba(255,255,255,0.1)] transition-all text-sm tracking-widest uppercase hover:bg-gray-200 hover:shadow-[0_0_40px_rgba(255,255,255,0.2)] disabled:opacity-50 disabled:cursor-not-allowed border border-white/20"
              >
                {loading ? 'Encrypting Logic...' : 'Establish Database Lock'} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </FadeInUp>

      </form>
    </>
  )
}
