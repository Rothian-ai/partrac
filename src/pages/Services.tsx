import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import PageTransition from '@/components/PageTransition'
import PageHero from '@/components/PageHero'
import Reveal, { RevealItem } from '@/components/Reveal'
import SplitText from '@/components/SplitText'
import Media from '@/components/Media'
import { ButtonLink } from '@/components/Button'
import { serviceGroups, company } from '@/data/site'

function ServiceGroupBlock({
  group,
  index,
}: {
  group: (typeof serviceGroups)[number]
  index: number
}) {
  const flipped = index % 2 === 1
  return (
    <section id={group.id} className="scroll-mt-28 border-t border-slate/10 py-20 md:py-32">
      <div className="edge">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Sticky intro */}
          <div className={flipped ? 'lg:order-2' : ''}>
            <div className="lg:sticky lg:top-28">
              <span className="eyebrow text-coral">{group.eyebrow}</span>
              <SplitText as="h2" text={group.title} className="h2 mt-4 uppercase text-slate" />
              <Reveal delay={0.15}>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-600">{group.lede}</p>
              </Reveal>
              <Reveal delay={0.25} className="mt-8">
                <Media
                  src={group.image}
                  label={
                    group.id === 'metocean'
                      ? 'Offshore metocean measurement campaign'
                      : 'Seabed survey & sediment sampling at sea'
                  }
                  alt={`${group.title} at Partrac`}
                  ratio="aspect-[5/4]"
                />
              </Reveal>
            </div>
          </div>

          {/* Service list */}
          <Reveal stagger={0.08} className={flipped ? 'lg:order-1' : ''}>
            <ul className="flex flex-col">
              {group.services.map((s, i) => {
                const Icon = s.icon
                return (
                  <RevealItem key={s.title}>
                    <div className="group flex gap-5 border-b border-slate/10 py-7 transition-colors hover:border-coral/40">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-paper text-teal-deep transition-colors duration-500 group-hover:bg-coral group-hover:text-white">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </div>
                      <div>
                        <div className="flex items-baseline gap-3">
                          <span className="font-display text-xs text-slate-300">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <h3 className="font-display text-2xl uppercase tracking-display text-slate">
                            {s.title}
                          </h3>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-slate-500">{s.blurb}</p>
                      </div>
                    </div>
                  </RevealItem>
                )
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default function Services() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300)
    }
  }, [hash])

  return (
    <PageTransition>
      <PageHero
        eyebrow="Services"
        title="Turning the marine environment into decisions"
        lede={company.intro}
      />

      {serviceGroups.map((group, i) => (
        <ServiceGroupBlock key={group.id} group={group} index={i} />
      ))}

      <section className="border-t border-slate/10 bg-paper py-24 md:py-32">
        <div className="edge flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <SplitText
            as="h2"
            text="Not sure where to start? We’ll scope it with you."
            className="h3 max-w-2xl uppercase text-slate"
          />
          <ButtonLink to="/contact" variant="primary">
            Talk to a specialist
          </ButtonLink>
        </div>
      </section>
    </PageTransition>
  )
}
