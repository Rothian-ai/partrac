import { cn } from '@/lib/utils'

/**
 * Infinite horizontal marquee (pure CSS translate loop).
 * Duplicates children so the track scrolls seamlessly.
 */
export default function Marquee({
  items,
  className,
  speed = 42,
}: {
  items: string[]
  className?: string
  speed?: number
}) {
  const doubled = [...items, ...items]
  return (
    <div className={cn('group relative flex overflow-hidden', className)}>
      <div
        className="flex shrink-0 items-center gap-16 pr-16"
        style={{ animation: `marquee ${speed}s linear infinite` }}
      >
        {doubled.map((it, i) => (
          <span
            key={i}
            className="whitespace-nowrap font-display text-3xl uppercase tracking-display text-white/25 transition-colors md:text-4xl"
          >
            {it}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) { .group [style*="marquee"] { animation: none !important; } }
      `}</style>
    </div>
  )
}
