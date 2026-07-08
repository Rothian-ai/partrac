import { useState } from 'react'
import { ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Smart media block. Renders a real (lazy-loaded) image when `src` is provided
 * and loads successfully; otherwise falls back to a captioned gradient placeholder
 * that marks what asset belongs here. Replaces the old <Placeholder>.
 */
export default function Media({
  src,
  alt,
  label,
  className,
  imgClassName,
  ratio = 'aspect-[4/3]',
  rounded = 'rounded-2xl',
  overlay = false,
  priority = false,
}: {
  src?: string
  alt?: string
  label: string
  className?: string
  imgClassName?: string
  ratio?: string
  rounded?: string
  overlay?: boolean
  priority?: boolean
}) {
  const [failed, setFailed] = useState(false)
  const showImg = src && !failed

  return (
    <div className={cn('relative overflow-hidden', ratio, rounded, className)}>
      {showImg ? (
        <>
          <img
            src={src}
            alt={alt ?? label}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setFailed(true)}
            className={cn('h-full w-full object-cover', imgClassName)}
          />
          {overlay && (
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/10 to-transparent" />
          )}
        </>
      ) : (
        <div className="media-placeholder h-full w-full">
          <div className="relative z-10 flex flex-col items-center gap-3 px-6 text-center">
            <ImageIcon className="h-6 w-6 text-white/40" strokeWidth={1.5} />
            <span className="max-w-[16rem] text-xs font-medium uppercase tracking-eyebrow text-white/45">
              {label}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
