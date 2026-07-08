import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

/** Wraps each page in a soft fade/rise on mount for cohesive route transitions. */
export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  )
}
