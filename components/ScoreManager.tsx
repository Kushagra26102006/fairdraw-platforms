'use client'

import { useState, useTransition } from 'react'
import { Toaster, toast } from 'sonner'
import { FadeInUp } from './MotionWrapper'
import ScoreForm from './ScoreForm'
import ScoreList from './ScoreList'
import { deleteScoreAction } from '@/app/actions/scores'

type ScoreItem = {
  id: string;
  score: number;
  date: string;
}

export default function ScoreManager({ initialScores }: { initialScores: ScoreItem[] }) {
  const [scores, setScores] = useState<ScoreItem[]>(initialScores)
  const [, startTransition] = useTransition()

  const handleOptimisticAddition = (newScore: ScoreItem) => {
    // 1. Instantly merge new array parameter at offset 0 securely
    // 2. Mathematically slice boundary natively mapping the exact physical 5-limit globally instantly
    setScores(prev => [newScore, ...prev].slice(0, 5))
  }

  const handleDelete = (id: string) => {
    // Optimistically update matrix explicitly rapidly
    setScores(prev => prev.filter(s => s.id !== id))
    
    startTransition(async () => {
      try {
        await deleteScoreAction(id)
        toast.success("Payload trace purged definitively natively.")
      } catch (err: unknown) {
        toast.error((err as Error).message || 'System failed deleting matrix structures locally.')
      }
    })
  }

  return (
    <>
      <Toaster position="bottom-right" richColors theme="light" />
      <div className="space-y-8">
        <ScoreForm onScoreOptimistic={handleOptimisticAddition} />
        
        <FadeInUp delay={0.15}>
           <ScoreList scores={scores} onDelete={handleDelete} />
        </FadeInUp>
      </div>
    </>
  )
}
