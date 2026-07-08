import { Link } from 'react-router-dom'
import { Linkedin } from 'lucide-react'
import PageTransition from '@/components/PageTransition'
import PageHero from '@/components/PageHero'
import Reveal, { RevealItem } from '@/components/Reveal'
import SectionHeading from '@/components/SectionHeading'
import { ButtonLink } from '@/components/Button'
import { team, company } from '@/data/site'

/** Monogram avatar — no portraits are published on the source site. */
function Monogram({ name }: { name: string }) {
  const initials = name
    .replace(/^Dr\s+/, '')
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
  return (
    <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl bg-abyss">
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-teal/30 blur-3xl" />
      <span className="font-display text-7xl uppercase tracking-display text-white/90 md:text-8xl">
        {initials}
      </span>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
    </div>
  )
}

export default function Team() {
  return (
    <PageTransition>
      <PageHero eyebrow="Meet the team" title="The best people, for the best outcomes" lede={team.intro} />

      <section className="bg-white py-20 md:py-28">
        <div className="edge">
          <Reveal stagger={0.12} className="grid gap-10 md:grid-cols-3">
            {team.members.map((m) => (
              <RevealItem key={m.name}>
                <article className="group flex h-full flex-col">
                  <div className="overflow-hidden rounded-2xl">
                    <div className="transition-transform duration-700 ease-premium group-hover:scale-[1.03]">
                      <Monogram name={m.name} />
                    </div>
                  </div>
                  <div className="mt-6 flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-display text-2xl uppercase tracking-display text-slate">
                        {m.name}
                      </h2>
                      <p className="mt-1 text-sm font-semibold text-coral">{m.role}</p>
                    </div>
                    <a
                      href={company.linkedin}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${m.name} on LinkedIn`}
                      className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate/15 text-slate-500 transition-colors hover:border-slate hover:text-slate"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-500">{m.bio}</p>
                </article>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Culture band */}
      <section className="overflow-hidden bg-abyss py-24 text-white md:py-32">
        <div className="edge grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="Behind the data"
            title="A team of PhD-grade specialists"
            tone="light"
          />
          <Reveal delay={0.2}>
            <p className="text-lg leading-relaxed text-white/70">
              Beyond our directors, Partrac brings together specialists in advanced metocean
              analysis, coastal processes, coastal modelling, geomorphology and
              flow–sediment–structure interactions — the depth of expertise our clients rely on to
              make critical decisions.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/careers" variant="primary">
                Join the team
              </ButtonLink>
              <Link
                to="/about"
                className="inline-flex items-center rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-slate"
              >
                Our story
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  )
}
