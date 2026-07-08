import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { nav, company } from '@/data/site'
import { cn } from '@/lib/utils'
import Logo from './Logo'
import { ButtonLink } from './Button'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  useEffect(() => setOpen(false), [pathname])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,box-shadow] duration-500 ease-premium',
          scrolled
            ? 'bg-white/85 shadow-[0_1px_0_rgba(51,63,72,0.08)] backdrop-blur-xl'
            : 'bg-transparent',
        )}
      >
        <nav className="edge flex h-20 items-center justify-between md:h-24">
          <Logo className="relative z-10" invert={!scrolled} />

          <ul className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <li key={item.to} className="group relative">
                <Link
                  to={item.to}
                  className={cn(
                    'flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300',
                    scrolled ? 'text-slate hover:text-coral' : 'text-white/85 hover:text-white',
                    pathname === item.to && (scrolled ? 'text-coral' : 'text-white'),
                  )}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="pointer-events-none absolute left-0 top-full w-64 pt-3 opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:opacity-100">
                    <div className="overflow-hidden rounded-2xl border border-slate/10 bg-white p-2 shadow-[0_20px_60px_-20px_rgba(51,63,72,0.35)]">
                      {item.children.map((c) => (
                        <Link
                          key={c.to}
                          to={c.to}
                          className="flex items-center justify-between rounded-xl px-4 py-3 text-sm text-slate-600 transition-colors hover:bg-paper hover:text-slate"
                        >
                          {c.label}
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-40" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <ButtonLink
              to="/contact"
              variant={scrolled ? 'primary' : 'light'}
              withArrow
              className="!px-6 !py-3"
            >
              Get in touch
            </ButtonLink>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={cn(
              'relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden',
              scrolled || open
                ? 'border-slate/15 text-slate'
                : 'border-white/25 text-white',
            )}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-abyss-deep lg:hidden"
          >
            <div className="edge flex h-full flex-col justify-center">
              <ul className="flex flex-col gap-1">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.to}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 * i + 0.1, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      to={item.to}
                      className="block border-b border-white/10 py-4 font-display text-4xl uppercase tracking-display text-white"
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-10 flex flex-col gap-2 text-sm text-white/60"
              >
                <a href={`mailto:${company.email}`} className="hover:text-white">
                  {company.email}
                </a>
                <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="hover:text-white">
                  {company.phone}
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
