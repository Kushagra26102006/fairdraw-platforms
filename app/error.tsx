'use client'
 
import { useEffect } from 'react'
import { AlertTriangle, RefreshCcw } from 'lucide-react'
 
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Gracefully log structural errors catching any async failures executing locally avoiding crashing browsers.
    console.error('Next.js Execution Error Caught via Root Boundary Array:', error)
  }, [error])
 
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50/90 backdrop-blur-md px-4 fixed inset-0 z-50 transition-all duration-300">
      <div className="max-w-md w-full bg-white p-10 rounded-[2rem] shadow-[0_20px_40px_rgba(0,0,0,0.1)] border border-red-100 text-center space-y-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-400/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
        
        <div className="mx-auto w-20 h-20 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mb-6 shadow-inner ring-1 ring-red-100 relative z-10">
          <AlertTriangle className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-black text-gray-900 tracking-tight relative z-10">System Error Intercepted</h2>
        <p className="text-sm text-gray-500 leading-relaxed font-medium relative z-10">
          A critical rendering exception was safely caught resolving structural database limits dynamically perfectly intercepting UI crashes.
        </p>
        <button
          onClick={() => reset()}
          className="w-full bg-gray-900 hover:bg-black text-white font-black py-4 px-6 mt-4 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all uppercase tracking-widest flex items-center justify-center gap-3 active:scale-[0.98] relative z-10"
        >
          <RefreshCcw className="w-5 h-5" /> Attempt Secure Recovery
        </button>
      </div>
    </div>
  )
}
