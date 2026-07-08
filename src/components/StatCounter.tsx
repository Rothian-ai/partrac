import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

/** Counts up to `value` when scrolled into view. Handles year-style values (no easing jump). */
export default function StatCounter({
  value,
  prefix = '',
  suffix = '',
  isYear = false,
  duration = 1600,
}: {
  value: number
  prefix?: string
  suffix?: string
  isYear?: boolean
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const [display, setDisplay] = useState(isYear ? value - 12 : 0)

  useEffect(() => {
    if (!inView) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setDisplay(value)
      return
    }
    const from = isYear ? value - 12 : 0
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(Math.round(from + (value - from) * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, duration, isYear])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  )
}
