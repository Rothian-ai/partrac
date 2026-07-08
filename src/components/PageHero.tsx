import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import SplitText from './SplitText'
import Reveal from './Reveal'
import { cn } from '@/lib/utils'

/**
 * Cinematic interior-page hero: abyss gradient, eyebrow, large split title,
 * optional lede, and a subtle parallax glow.
 */
export default function PageHero({
  eyebrow,
  title,
  lede,
  align = 'left',
  className,
}: {
  eyebrow: string
  title: string
  lede?: string
  align?: 'left' | 'center'
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const glowY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.2])

  return (
    <section
      ref={ref}
      className={cn(
        'relative flex min-h-[72vh] items-end overflow-hidden bg-abyss pb-16 pt-40 text-white md:min-h-[80vh] md:pb-24',
        className,
      )}
    >
      <motion.div
        style={{ y: glowY }}
        className="pointer-events-none absolute -right-1/4 -top-1/4 h-[70vh] w-[70vw] rounded-full bg-teal/25 blur-[130px]"
      />
      <motion.div
        style={{ y: glowY }}
        className="pointer-events-none absolute -left-1/4 bottom-0 h-[50vh] w-[50vw] rounded-full bg-coral/10 blur-[130px]"
      />

      <motion.div
        style={{ y: contentY, opacity }}
        className={cn('edge relative', align === 'center' && 'text-center')}
      >
        <Reveal>
          <span
            className={cn(
              'eyebrow inline-flex items-center gap-3 text-teal-light',
              align === 'center' && 'justify-center',
            )}
          >
            <span className="h-px w-10 bg-teal-light/60" />
            {eyebrow}
          </span>
        </Reveal>
        <SplitText
          as="h1"
          text={title}
          className={cn('h1 mt-6 max-w-[18ch] uppercase text-white', align === 'center' && 'mx-auto')}
          stagger={0.05}
        />
        {lede && (
          <Reveal delay={0.3}>
            <p
              className={cn(
                'mt-8 max-w-2xl text-lg leading-relaxed text-white/70',
                align === 'center' && 'mx-auto',
              )}
            >
              {lede}
            </p>
          </Reveal>
        )}
      </motion.div>
    </section>
  )
}
