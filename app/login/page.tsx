'use client'

import { login } from '@/app/actions/auth'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useSearchParams } from 'next/navigation'
import { ArrowRight, Lock, Mail } from 'lucide-react'
import { Suspense } from 'react'

function LoginForm() {
  const searchParams = useSearchParams()
  const message = searchParams.get('message')

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-black overflow-hidden relative selection:bg-indigo-500/30">
      {/* Background Orbs specifically mapping Midnight SaaS rendering dynamically */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="absolute w-[40rem] h-[40rem] bg-indigo-600/15 rounded-full blur-[120px] mix-blend-screen translate-x-1/4 -translate-y-1/4"></div>
        <div className="absolute w-[30rem] h-[30rem] bg-purple-600/15 rounded-full blur-[100px] mix-blend-screen -translate-x-1/4 translate-y-1/4"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <Link href="/" className="inline-block text-2xl font-black tracking-tighter text-white mb-6 hover:scale-105 transition-transform">
            GIVE<span className="text-indigo-500">BACK</span>
          </Link>
          <h2 className="text-3xl font-extrabold tracking-tight text-white mb-2">Access Portal</h2>
          <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Verify organizational profile natively securely.</p>
        </div>

        <div className="bg-white/[0.02] border border-white/[0.05] p-8 rounded-[2rem] backdrop-blur-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] relative">
          <form className="space-y-5" action={login}>
            <div className="space-y-4">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-600 group-focus-within:text-indigo-400 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="block w-full h-14 pl-12 pr-4 rounded-xl border border-white/5 bg-black/40 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm font-medium"
                  placeholder="Network Identity (Email)"
                />
              </div>

              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-600 group-focus-within:text-indigo-400 transition-colors">
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className="block w-full h-14 pl-12 pr-4 rounded-xl border border-white/5 bg-black/40 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm font-medium"
                  placeholder="Security Keyframe (Password)"
                />
              </div>
            </div>

            {message && (
              <motion.div 
                initial={{ opacity: 0, height: 0, scale: 0.98 }}
                animate={{ opacity: 1, height: 'auto', scale: 1 }}
                className="p-3.5 bg-red-500/10 border border-red-500/20 rounded-xl mt-4"
              >
                <p className="text-center text-xs font-black text-red-400 tracking-wider uppercase">
                  {message}
                </p>
              </motion.div>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="group relative flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-4 text-sm font-black text-white hover:bg-indigo-500 shadow-[0_0_30px_rgba(99,102,241,0.25)] transition-all uppercase tracking-widest mt-8 border border-indigo-500/50"
            >
              Unlock Terminal <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </motion.button>
          </form>
        </div>

        <div className="text-center mt-8">
          <Link href="/signup" className="text-xs font-black uppercase tracking-widest text-gray-600 hover:text-white transition-colors">
             Offline node? <span className="text-indigo-400">Initialize Structurally</span>
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

// NextJS expects exactly suspended paths tracking search params on client bounds correctly natively
export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  )
}
