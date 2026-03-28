'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, User, ChevronDown, Shield, LogOut, Heart } from 'lucide-react'
import { logout } from '@/app/actions/auth'
import type { User as SupabaseUser } from '@supabase/supabase-js'

interface HeaderClientProps {
  user: SupabaseUser | null
  isAdmin: boolean
}

export default function HeaderClient({ user, isAdmin }: HeaderClientProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const pathname = usePathname()

  // Handle sticky scrolling physics intelligently
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Index', href: '/' },
    ...(user ? [{ name: 'Command Center', href: '/dashboard' }] : []),
  ]

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out border-b ${
        isScrolled
          ? 'bg-black/60 backdrop-blur-2xl border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.8)] py-3'
          : 'bg-transparent border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-2 group relative z-50 shrink-0">
             <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.5)] group-hover:shadow-[0_0_25px_rgba(168,85,247,0.7)] transition-all duration-300">
                <Heart className="w-4 h-4 text-white" />
             </div>
             <span className="text-xl font-black tracking-tighter text-white">Give<span className="text-indigo-400">Back.</span></span>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-[11px] font-black uppercase tracking-[0.2em] transition-colors ${
                  pathname === link.href ? 'text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]' : 'text-gray-400 hover:text-indigo-400'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* ACTION BUTTONS */}
          <div className="hidden md:flex items-center justify-end gap-4 min-w-[200px]">
            {user ? (
               <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-2xl transition-all shadow-sm group"
                  >
                    <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-500/50">
                      <User className="w-3.5 h-3.5 text-indigo-400" />
                    </div>
                    <span className="text-xs font-bold text-gray-300 uppercase tracking-widest max-w-[100px] truncate">{user.email?.split('@')[0] || 'Unknown'}</span>
                    <ChevronDown className={`w-3 h-3 text-gray-500 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {userMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 mt-3 w-56 rounded-2xl bg-black/90 backdrop-blur-3xl border border-white/10 shadow-[0_15px_50px_rgba(0,0,0,0.5)] py-2 overflow-hidden"
                      >
                         <div className="px-4 py-3 border-b border-white/5 mb-2">
                           <p className="text-[10px] font-black uppercase tracking-widest text-indigo-500 mb-1">Authenticated Identity</p>
                           <p className="text-sm font-bold text-white truncate">{user.email || 'Unknown User'}</p>
                         </div>
                         <Link href="/dashboard" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-gray-300 hover:text-white hover:bg-white/5 transition-colors uppercase tracking-widest">
                            <User className="w-4 h-4 text-indigo-400" />
                            Command Center
                         </Link>
                         {isAdmin && (
                           <Link href="/admin" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-emerald-400 hover:bg-emerald-500/10 transition-colors uppercase tracking-widest">
                             <Shield className="w-4 h-4 text-emerald-500" />
                             Admin Matrix
                           </Link>
                         )}
                         <div className="h-px bg-white/5 my-2 w-full" />
                         <form action={logout} className="w-full">
                            <button type="submit" onClick={() => setUserMenuOpen(false)} className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-red-400 hover:bg-red-500/10 transition-colors uppercase tracking-widest">
                              <LogOut className="w-4 h-4" />
                              Kill Session
                            </button>
                         </form>
                      </motion.div>
                    )}
                  </AnimatePresence>
               </div>
            ) : (
              <>
                <Link href="/login" className="text-[11px] font-black text-gray-300 hover:text-white uppercase tracking-widest transition-colors">
                  Authenticate
                </Link>
                <Link href="/subscribe" className="bg-white text-black text-[11px] font-black uppercase tracking-widest px-6 py-3 rounded-xl hover:bg-gray-200 transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]">
                  Initiate Link
                </Link>
              </>
            )}
          </div>

          {/* MOBILE TOGGLE */}
          <button
            className="md:hidden relative z-50 p-2 text-gray-300 hover:text-white transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
             {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE FULLSCREEN MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
           <motion.div
             initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
             animate={{ opacity: 1, backdropFilter: 'blur(30px)' }}
             exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
             className="md:hidden fixed inset-0 z-40 bg-black/90 flex flex-col items-center justify-center pt-20 pb-10 px-6 gap-8 overflow-y-auto"
           >
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-black uppercase tracking-[0.2em] text-gray-300 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              
              <div className="w-full h-px bg-white/10 my-4" />

              {user ? (
                 <div className="flex flex-col items-center gap-6 w-full">
                    {isAdmin && (
                      <Link href="/admin" onClick={() => setMobileMenuOpen(false)} className="text-lg font-black uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-8 py-4 rounded-2xl w-full text-center">
                         Admin Terminal
                      </Link>
                    )}
                    <form action={logout} className="w-full">
                      <button type="submit" className="text-xs font-black uppercase tracking-[0.25em] text-red-500 w-full text-center py-4 border border-red-500/20 rounded-2xl hover:bg-red-500/10">
                         Terminate Connection
                      </button>
                    </form>
                 </div>
              ) : (
                <div className="flex flex-col w-full gap-4">
                  <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="w-full text-center py-4 rounded-xl border border-white/10 text-xs font-black uppercase tracking-[0.2em] text-white hover:bg-white/5">
                    Authenticate
                  </Link>
                  <Link href="/subscribe" onClick={() => setMobileMenuOpen(false)} className="w-full text-center py-4 rounded-xl bg-indigo-600 text-xs font-black uppercase tracking-[0.2em] text-white shadow-[0_0_20px_rgba(79,70,229,0.4)]">
                    Initiate Premium
                  </Link>
                </div>
              )}
           </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
