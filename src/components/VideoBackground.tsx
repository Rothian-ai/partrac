import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * Full-bleed background video with graceful fallback chain:
 *   1. <video> if `src` provided and loads
 *   2. real poster image (`fallbackImage`) if video missing/errors
 *   3. animated teal "abyss" gradient as last resort
 */
export default function VideoBackground({
  src,
  fallbackImage,
  label = 'Add cinematic footage → /public/videos/hero-ocean.mp4',
  className,
}: {
  src?: string
  fallbackImage?: string
  label?: string
  className?: string
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoFailed, setVideoFailed] = useState(!src)
  const [imgFailed, setImgFailed] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce && videoRef.current) videoRef.current.pause()
  }, [])

  const showVideo = src && !videoFailed
  const showImg = !showVideo && fallbackImage && !imgFailed

  return (
    <div className={cn('absolute inset-0 overflow-hidden', className)}>
      {showVideo ? (
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={fallbackImage}
          onError={() => setVideoFailed(true)}
        >
          <source src={src} type="video/mp4" />
        </video>
      ) : showImg ? (
        <img
          src={fallbackImage}
          alt=""
          aria-hidden
          className="h-full w-full scale-105 object-cover"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 bg-abyss">
          <div className="absolute inset-0 animate-gradient-pan bg-[length:200%_200%] bg-gradient-to-br from-teal-deep/0 via-teal/20 to-teal-light/10" />
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] uppercase tracking-eyebrow text-white/25">
            {label}
          </span>
        </div>
      )}
    </div>
  )
}
