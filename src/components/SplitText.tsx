import { motion, type Variants } from 'framer-motion'

/**
 * Word-by-word masked reveal for large display headings.
 * Each word rises from behind an overflow-clip mask.
 */
export default function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.055,
  once = true,
  as: Tag = 'h2',
}: {
  text: string
  className?: string
  delay?: number
  stagger?: number
  once?: boolean
  as?: 'h1' | 'h2' | 'h3' | 'p'
}) {
  const words = text.split(' ')

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  }
  const word: Variants = {
    hidden: { y: '110%' },
    show: { y: '0%', transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: '-8% 0px' }}
      className={className}
      role="text"
      aria-label={text}
    >
      <Tag className="m-0 flex flex-wrap gap-x-[0.28em] gap-y-1">
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden py-[0.04em]">
            <motion.span variants={word} className="inline-block will-reveal" aria-hidden>
              {w}
            </motion.span>
          </span>
        ))}
      </Tag>
    </motion.div>
  )
}
