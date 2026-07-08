import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import Magnetic from './Magnetic'

type Variant = 'primary' | 'ghost' | 'light'

const base =
  'group relative inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-[transform,background-color,color,border-color] duration-500 ease-premium'

const variants: Record<Variant, string> = {
  primary: 'bg-coral text-white hover:bg-coral-600',
  ghost: 'border border-slate/20 text-slate hover:border-slate hover:bg-slate hover:text-white',
  light: 'border border-white/25 text-white hover:bg-white hover:text-slate',
}

type CommonProps = {
  children: ReactNode
  variant?: Variant
  className?: string
  withArrow?: boolean
  magnetic?: boolean
}

function Inner({ children, withArrow = true }: { children: ReactNode; withArrow?: boolean }) {
  return (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-500 ease-premium group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={2}
        />
      )}
    </>
  )
}

export function ButtonLink({
  to,
  external,
  variant = 'primary',
  className,
  withArrow = true,
  magnetic = true,
  children,
}: CommonProps & { to: string; external?: boolean }) {
  const classes = cn(base, variants[variant], className)
  const content = <Inner withArrow={withArrow}>{children}</Inner>
  const el = external ? (
    <a href={to} target="_blank" rel="noreferrer noopener" className={classes}>
      {content}
    </a>
  ) : (
    <Link to={to} className={classes}>
      {content}
    </Link>
  )
  return magnetic ? <Magnetic strength={0.25}>{el}</Magnetic> : el
}

export function Button({
  variant = 'primary',
  className,
  withArrow = true,
  magnetic = true,
  children,
  ...props
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const el = (
    <button className={cn(base, variants[variant], className)} {...props}>
      <Inner withArrow={withArrow}>{children}</Inner>
    </button>
  )
  return magnetic ? <Magnetic strength={0.25}>{el}</Magnetic> : el
}
