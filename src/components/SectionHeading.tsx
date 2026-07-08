import { cn } from '@/lib/utils'
import Reveal from './Reveal'
import SplitText from './SplitText'

/** Editorial section header: eyebrow + large split-text title + optional lede. */
export default function SectionHeading({
  eyebrow,
  title,
  lede,
  align = 'left',
  tone = 'dark',
  className,
  as = 'h2',
}: {
  eyebrow?: string
  title: string
  lede?: string
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  className?: string
  as?: 'h1' | 'h2' | 'h3'
}) {
  const light = tone === 'light'
  return (
    <div
      className={cn(
        'flex flex-col',
        align === 'center' ? 'items-center text-center' : 'items-start',
        className,
      )}
    >
      {eyebrow && (
        <Reveal>
          <span
            className={cn(
              'eyebrow mb-5 inline-flex items-center gap-2',
              light ? 'text-teal-light' : 'text-coral',
            )}
          >
            <span className={cn('h-px w-8', light ? 'bg-teal-light/60' : 'bg-coral/60')} />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <SplitText
        as={as}
        text={title}
        className={cn(
          'h2 uppercase',
          light ? 'text-white' : 'text-slate',
          align === 'center' && 'items-center',
        )}
      />
      {lede && (
        <Reveal delay={0.15}>
          <p
            className={cn(
              'mt-6 max-w-2xl text-base leading-relaxed sm:text-lg',
              light ? 'text-white/70' : 'text-slate-600',
              align === 'center' && 'mx-auto',
            )}
          >
            {lede}
          </p>
        </Reveal>
      )}
    </div>
  )
}
