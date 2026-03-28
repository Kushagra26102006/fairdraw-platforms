'use client'

import { Target, Trash2 } from 'lucide-react'
import { StaggerContainer, StaggerItem } from './MotionWrapper'

type ScoreItem = {
  id: string;
  score: number;
  date: string;
}

export default function ScoreList({ scores, onDelete }: { scores: ScoreItem[], onDelete: (id: string) => void }) {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
       <div className="flex items-center justify-between mb-8">
         <div className="flex items-center gap-3">
           <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
             <Target className="w-5 h-5 text-gray-600" />
           </div>
           <h3 className="text-xl font-bold text-gray-900 tracking-tight">Active Matrix Array</h3>
         </div>
         <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-100 shadow-sm">
           Rolling Limit: 5
         </span>
       </div>
       
       {scores && scores.length > 0 ? (
         <StaggerContainer className="grid grid-cols-1 gap-4">
           {scores.map((score, idx) => (
             <StaggerItem key={score.id} className="flex justify-between items-center p-4 rounded-2xl border border-gray-100 bg-white hover:border-indigo-200 hover:shadow-md hover:bg-indigo-50/30 transition-all group">
               <div className="flex items-center gap-4">
                 <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-gray-50 text-gray-400 font-black text-sm border border-gray-200 group-hover:bg-indigo-600 group-hover:text-white transition-colors shadow-sm">
                   {idx + 1}
                 </div>
                 <span className="text-sm font-bold text-gray-600 tracking-wide uppercase">
                   {new Date(score.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                 </span>
               </div>
               <div className="flex items-center gap-3">
                 <span className="inline-flex items-center justify-center min-w-[3.5rem] rounded-xl bg-gray-50 px-5 py-2.5 text-xl font-black text-gray-900 border border-gray-200 group-hover:border-indigo-200 group-hover:text-indigo-700 transition-colors shadow-sm">
                   {score.score}
                 </span>
                 <button onClick={() => onDelete(score.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer" title="Purge sequence">
                    <Trash2 className="w-4 h-4" />
                 </button>
               </div>
             </StaggerItem>
           ))}
         </StaggerContainer>
       ) : (
         <div className="text-center py-12 bg-gray-50/50 rounded-2xl border border-gray-200 border-dashed">
           <Target className="w-10 h-10 text-gray-300 mx-auto mb-3" />
           <p className="text-sm text-gray-500 font-bold tracking-wide">No verified score modules submitted yet!</p>
         </div>
       )}
    </div>
  )
}
