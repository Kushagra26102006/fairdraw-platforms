import Link from 'next/link'
import { Heart, Globe, Mail, MessageCircle } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10 relative overflow-hidden mt-auto">
      {/* Visual glowing border top natively */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-32 bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 group relative z-50 shrink-0 mb-6">
               <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                  <Heart className="w-4 h-4 text-white" />
               </div>
               <span className="text-xl font-black tracking-tighter text-white">Give<span className="text-indigo-400">Back.</span></span>
            </Link>
            <p className="text-sm font-medium text-gray-400 leading-relaxed max-w-sm mb-8 tracking-wide">
              An advanced algorithmic subscription engine structurally redistributing global prize pools natively toward transparent impact organizations.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all">
                 <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all">
                 <MessageCircle className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all">
                 <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-6">Execution Matrices</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/" className="text-sm font-bold text-gray-400 hover:text-white transition-colors tracking-wide">
                  Topology
                </Link>
              </li>
              <li>
                <Link href="/charities" className="text-sm font-bold text-gray-400 hover:text-white transition-colors tracking-wide">
                  Foundation Scope
                </Link>
              </li>
              <li>
                <Link href="/subscribe" className="text-sm font-bold text-gray-400 hover:text-white transition-colors tracking-wide">
                  Global Configuration
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-6">Legal Boundaries</h4>
            <ul className="space-y-4">
              <li>
                <Link href="#" className="text-sm font-bold text-gray-400 hover:text-white transition-colors tracking-wide">
                  Privacy Protocols
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm font-bold text-gray-400 hover:text-white transition-colors tracking-wide">
                  Terms of Execution
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm font-bold text-gray-400 hover:text-white transition-colors tracking-wide">
                  Risk Disclosures
                </Link>
              </li>
            </ul>
          </div>
          
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">
            © {currentYear} Digital Heroes Foundation. Engineered Securely.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">System Operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
