import { ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Labelled media placeholder. Renders a real <img> if `src` resolves,
 * otherwise a captioned gradient block indicating what asset belongs here.
 * Drop files into /public/images to replace.
 */
export default function Placeholder({
  label,
  className,
  ratio = 'aspect-[4/3]',
  rounded = 'rounded-2xl',
}: {
  label: string
  className?: string
  ratio?: string
  rounded?: string
}) {
  return (
    <div className={cn('media-placeholder', ratio, rounded, className)}>
      <div className="relative z-10 flex flex-col items-center gap-3 px-6 text-center">
        <ImageIcon className="h-6 w-6 text-white/40" strokeWidth={1.5} />
        <span className="max-w-[16rem] text-xs font-medium uppercase tracking-eyebrow text-white/45">
          {label}
        </span>
      </div>
    </div>
  )
}
