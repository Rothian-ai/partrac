import { Check, ArrowUpRight } from 'lucide-react'
import PageTransition from '@/components/PageTransition'
import PageHero from '@/components/PageHero'
import Reveal, { RevealItem } from '@/components/Reveal'
import SectionHeading from '@/components/SectionHeading'
import Media from '@/components/Media'
import { ButtonLink } from '@/components/Button'
import { careers } from '@/data/site'

export default function Careers() {
  return (
    <PageTransition>
      <PageHero eyebrow="Careers" title="Trusted to use your initiative" lede={careers.intro} />

      {/* Values */}
      <section className="bg-white py-24 md:py-32">
        <div className="edge">
          <SectionHeading
            eyebrow="Our values"
            title="What it means to work here"
            className="max-w-2xl"
          />
          <Reveal stagger={0.1} className="mt-14 grid gap-6 md:grid-cols-3">
            {careers.values.map((v, i) => (
              <RevealItem key={v.title}>
                <div className="flex h-full flex-col rounded-3xl border border-slate/10 bg-paper p-8 md:p-10">
                  <span className="font-display text-5xl text-slate-200">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 font-display text-2xl uppercase tracking-display text-slate">
                    {v.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">{v.body}</p>
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Benefits split */}
      <section className="overflow-hidden bg-abyss py-24 text-white md:py-32">
        <div className="edge grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <Media
              src="/images/photos/marine-4.jpg"
              label="Partrac people at work"
              alt="Working at Partrac"
              ratio="aspect-[4/3]"
            />
          </Reveal>
          <div>
            <SectionHeading eyebrow="Why Partrac" title="Grow with the best minds in the industry" tone="light" />
            <Reveal stagger={0.08} className="mt-8 flex flex-col gap-4">
              {careers.benefits.map((b) => (
                <RevealItem key={b}>
                  <div className="flex items-start gap-3 text-white/85">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-teal-light" />
                    <span>{b}</span>
                  </div>
                </RevealItem>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Apply CTA */}
      <section className="bg-white py-24 md:py-32">
        <div className="edge">
          <div className="relative overflow-hidden rounded-3xl bg-slate p-10 text-white md:p-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-coral/20 blur-3xl" />
            <div className="relative flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="h3 uppercase">Ready to join us?</h2>
                <p className="mt-3 max-w-md text-white/70">
                  View our current roles and start a career built on science, trust and the sea.
                </p>
              </div>
              <ButtonLink to={careers.applyUrl} external variant="primary">
                View current roles
              </ButtonLink>
            </div>
          </div>
          <p className="mt-6 text-sm text-slate-400">
            Roles are listed on our Personio careers portal
            <ArrowUpRight className="ml-1 inline h-3.5 w-3.5" />
          </p>
        </div>
      </section>
    </PageTransition>
  )
}
