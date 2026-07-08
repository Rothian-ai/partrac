import { Link } from 'react-router-dom'
import { Linkedin, Mail, Phone, ArrowUpRight } from 'lucide-react'
import { company, nav, offices } from '@/data/site'
import Logo from './Logo'
import SplitText from './SplitText'
import Reveal from './Reveal'
import { ButtonLink } from './Button'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-abyss-deep text-white">
      <div className="pointer-events-none absolute -left-1/4 top-0 h-[50vh] w-[80vw] rounded-full bg-teal/20 blur-[120px]" />

      {/* CTA band */}
      <div className="edge relative border-b border-white/10 py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <span className="eyebrow mb-6 inline-block text-teal-light">Let’s talk</span>
            <SplitText
              as="h2"
              text="Critical decisions deserve critical data."
              className="h1 uppercase text-white"
            />
          </div>
          <Reveal delay={0.2} className="lg:pb-3">
            <p className="mb-8 max-w-md text-white/70">
              Whether you’re at feasibility or planning offshore logistics, our specialists turn the
              marine environment into decisions you can defend.
            </p>
            <ButtonLink to="/contact" variant="primary">
              Start a conversation
            </ButtonLink>
          </Reveal>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="edge relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1.6fr]">
        <div>
          <Logo invert className="mb-6" />
          <p className="max-w-xs text-sm leading-relaxed text-white/55">
            {company.positioning}
          </p>
          <div className="mt-8 flex items-center gap-3">
            <a
              href={company.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Partrac on LinkedIn"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-white hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${company.email}`}
              aria-label="Email Partrac"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-white hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="eyebrow mb-6 text-white/40">Explore</h3>
          <ul className="space-y-3">
            {nav.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="group inline-flex items-center gap-1 text-sm text-white/70 transition-colors hover:text-white"
                >
                  {item.label}
                  <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-60" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow mb-6 text-white/40">Offices</h3>
          <div className="grid gap-8 sm:grid-cols-3">
            {offices.map((o) => (
              <div key={o.city} className="text-sm">
                <div className="mb-2 font-display text-lg uppercase tracking-display text-teal-light">
                  {o.city}
                </div>
                <address className="not-italic leading-relaxed text-white/55">
                  {o.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                {o.phone && (
                  <a
                    href={`tel:${o.phone.replace(/\s/g, '')}`}
                    className="mt-2 inline-flex items-center gap-1.5 text-white/70 hover:text-white"
                  >
                    <Phone className="h-3 w-3" />
                    {o.phone}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="edge flex flex-col gap-3 border-t border-white/10 py-8 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
        <p>
          © {company.founded}–{new Date().getFullYear()} {company.name}. {company.registration}.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span>{company.parent}</span>
          <Link to="/contact" className="hover:text-white/70">
            Privacy &amp; Cookie Policy
          </Link>
        </div>
      </div>
    </footer>
  )
}
