import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

type Direction = 'up' | 'down' | 'left' | 'right' | 'none'

const offset: Record<Direction, { x?: number; y?: number }> = {
  up: { y: 42 },
  down: { y: -42 },
  left: { x: 42 },
  right: { x: -42 },
  none: {},
}

/**
 * Scroll-triggered reveal. Fades + slides content in as it enters the viewport.
 * Supports staggering children via `stagger`.
 */
export default function Reveal({
  children,
  direction = 'up',
  delay = 0,
  once = true,
  stagger,
  className,
  as = 'div',
}: {
  children: ReactNode
  direction?: Direction
  delay?: number
  once?: boolean
  stagger?: number
  className?: string
  as?: 'div' | 'section' | 'li' | 'span'
}) {
  const MotionTag = motion[as] as typeof motion.div

  if (stagger) {
    const container: Variants = {
      hidden: {},
      show: { transition: { staggerChildren: stagger, delayChildren: delay } },
    }
    return (
      <MotionTag
        className={className}
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once, margin: '-12% 0px -12% 0px' }}
      >
        {children}
      </MotionTag>
    )
  }

  const variants: Variants = {
    hidden: { opacity: 0, ...offset[direction] },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: '-10% 0px -10% 0px' }}
    >
      {children}
    </MotionTag>
  )
}

/** A single staggered child — use inside a <Reveal stagger={...}> parent. */
export function RevealItem({
  children,
  direction = 'up',
  className,
}: {
  children: ReactNode
  direction?: Direction
  className?: string
}) {
  const variants: Variants = {
    hidden: { opacity: 0, ...offset[direction] },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  }
  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  )
}
