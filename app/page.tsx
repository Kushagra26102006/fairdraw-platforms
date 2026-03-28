'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Heart, Trophy, Activity, ArrowRight } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-black overflow-hidden relative selection:bg-indigo-500/30">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 -left-1/4 w-[150%] h-[150%] bg-indigo-900/10 rounded-full blur-[140px] mix-blend-screen pointer-events-none" />
        <div className="absolute bottom-0 -right-1/4 w-[120%] h-[120%] bg-purple-900/15 rounded-full blur-[140px] mix-blend-screen pointer-events-none" />
      </div>



      <main className="relative z-10 flex flex-col items-center justify-center min-h-[85vh] px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl space-y-8"
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-semibold tracking-wide"
          >
            <Heart className="w-4 h-4 fill-indigo-400" /> Redefining the intersection of Competition & Charity
          </motion.div>
          
          <h1 className="text-6xl md:text-8xl font-extrabold text-white tracking-tighter leading-[1.1]">
            Play with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Purpose.</span>
            <br /> Win with <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Impact.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed pt-2">
            The exclusive platform where your mathematically recorded scores dynamically transform into massive lottery prize pools, all while securely funding the world&apos;s most critical charitable organizations directly inline.
          </p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-10"
          >
            <Link href="/signup">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-9 py-4 bg-white text-black font-extrabold tracking-wide rounded-full text-lg shadow-[0_0_40px_rgba(99,102,241,0.3)] hover:shadow-[0_0_60px_rgba(99,102,241,0.5)] transition-shadow flex items-center gap-3"
              >
                Join the Movement <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Feature Highlights Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-28 text-left px-4"
        >
          <div className="bg-white/[0.03] border border-white/[0.05] p-8 rounded-3xl backdrop-blur-xl hover:bg-white/[0.05] transition-colors">
            <div className="w-14 h-14 bg-indigo-500/20 flex items-center justify-center rounded-2xl mb-6 shadow-inner ring-1 ring-white/10">
              <Activity className="text-indigo-400 w-7 h-7" />
            </div>
            <h3 className="text-white font-bold text-xl mb-3">Track 5 Scores</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Input your competitive matrix dynamically bounding parameters perfectly to officially enter the weekly algorithmic lottery sequences natively.</p>
          </div>

          <div className="bg-white/[0.03] border border-white/[0.05] p-8 rounded-3xl backdrop-blur-xl hover:bg-white/[0.05] transition-colors relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-colors pointer-events-none"></div>
            <div className="w-14 h-14 bg-purple-500/20 flex items-center justify-center rounded-2xl mb-6 shadow-inner ring-1 ring-white/10 relative z-10">
              <Trophy className="text-purple-400 w-7 h-7" />
            </div>
            <h3 className="text-white font-bold text-xl mb-3 relative z-10">Algorithm Payouts</h3>
            <p className="text-gray-400 text-sm leading-relaxed relative z-10">Mathematical sequences uniquely map exact matches isolating your sets to formally authorize secure tier-based 40% winnings arrays instantly.</p>
          </div>

          <div className="bg-white/[0.03] border border-white/[0.05] p-8 rounded-3xl backdrop-blur-xl hover:bg-white/[0.05] transition-colors">
            <div className="w-14 h-14 bg-pink-500/20 flex items-center justify-center rounded-2xl mb-6 shadow-inner ring-1 ring-white/10">
              <Heart className="text-pink-400 w-7 h-7" />
            </div>
            <h3 className="text-white font-bold text-xl mb-3">Enforced Charity</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Direct your active operational footprint permanently targeting perfectly verified causes distinctly mapped directly within your interactive profile framework.</p>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
