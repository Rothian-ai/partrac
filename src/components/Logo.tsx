import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

/**
 * Partrac logo. Uses the real brand SVG from /public/logos.
 * `invert` flips it to white for use on dark backgrounds.
 */
export default function Logo({
  className,
  invert = false,
}: {
  className?: string
  invert?: boolean
}) {
  return (
    <Link to="/" aria-label="Partrac — home" className={cn('inline-flex items-center', className)}>
      <img
        src="/logos/partrac-logo.svg"
        alt="Partrac"
        className={cn('h-9 w-auto transition-all duration-500', invert && 'brightness-0 invert')}
        width={178}
        height={67}
      />
    </Link>
  )
}
