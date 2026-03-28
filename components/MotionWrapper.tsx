'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

export function FadeInUp({ children, delay = 0, className = "" }: { children: ReactNode, className?: string, delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function StaggerContainer({ children, className = "" }: { children: ReactNode, className?: string }) {
  return (
    <motion.div
      variants={{
         hidden: { opacity: 0 },
         show: {
           opacity: 1,
           transition: { staggerChildren: 0.08 }
         }
      }}
      initial="hidden"
      animate="show"
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className = "", onClick }: { children: ReactNode, className?: string, onClick?: () => void }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 15 },
        show: { opacity: 1, y: 0 }
      }}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.div>
  )
}
