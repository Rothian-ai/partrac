import { ShieldCheck, FlaskConical, Handshake, Target } from 'lucide-react'
import PageTransition from '@/components/PageTransition'
import PageHero from '@/components/PageHero'
import Reveal, { RevealItem } from '@/components/Reveal'
import SplitText from '@/components/SplitText'
import SectionHeading from '@/components/SectionHeading'
import Media from '@/components/Media'
import StatCounter from '@/components/StatCounter'
import { ButtonLink } from '@/components/Button'
import { timeline, company, stats, offices } from '@/data/site'

const values = [
  {
    icon: FlaskConical,
    title: 'Science-led',
    body: 'PhD-grade specialists in metocean analysis, coastal processes, modelling and geomorphology.',
  },
  {
    icon: Target,
    title: 'Critical & valuable',
    body: 'Data that helps clients reduce risk and make informed, defensible decisions.',
  },
  {
    icon: ShieldCheck,
    title: 'QHSE first',
    body: 'Safety and quality embedded in every offshore campaign and deliverable.',
  },
  {
    icon: Handshake,
    title: 'Trusted partners',
    body: 'Relied upon by some of the world’s largest marine and renewable energy clients.',
  },
]

export default function About() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Our story"
        title="A three-person start-up. A trusted marine authority."
        lede={`Established in Glasgow in ${company.founded}, Partrac set out to give developers of complex marine projects high-quality, science-led metocean and geo-surveys. ${company.parent}.`}
      />

      {/* Intro split */}
      <section className="bg-white py-24 md:py-32">
        <div className="edge grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <Media
              src="/images/photos/marine-1.jpg"
              label="Partrac team & marine survey operations"
              alt="Partrac marine survey operations at sea"
              ratio="aspect-[4/5]"
            />
          </Reveal>
          <div>
            <SplitText
              as="h2"
              text="Two decades reading the sea, the weather and the seabed."
              className="h2 uppercase text-slate"
            />
            <Reveal delay={0.2}>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">
                Founded by Dr Kevin Black, Sam Athey and Peter Wilson, Partrac has grown from a
                three-person start-up into a trusted consultancy of PhD-grade specialists — with
                expertise in advanced metocean analysis, coastal processes, coastal modelling,
                geomorphology and flow–sediment–structure interactions.
              </p>
            </Reveal>
            <Reveal delay={0.35} className="mt-8">
              <p className="text-lg leading-relaxed text-slate-600">
                Today, from three UK offices, we remain trusted to provide critical data and advice to
                some of the world’s largest marine and renewable energy clients.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="overflow-hidden bg-abyss py-24 text-white md:py-32">
        <div className="edge">
          <SectionHeading eyebrow="Milestones" title="The Partrac journey" tone="light" className="max-w-2xl" />
          <div className="mt-16 grid gap-0 md:grid-cols-2 lg:grid-cols-4">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.1}>
                <div className="relative border-t border-white/15 pt-8 md:pr-8">
                  <span className="absolute -top-2 left-0 h-3 w-3 rounded-full bg-coral" />
                  <div className="text-gradient-teal font-display text-5xl uppercase">{t.year}</div>
                  <h3 className="mt-4 font-display text-xl uppercase tracking-display text-white">
                    {t.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{t.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-20 md:py-28">
        <div className="edge grid gap-px overflow-hidden rounded-3xl border border-slate/10 bg-slate/10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-white p-8 md:p-10">
              <div className="font-display text-5xl text-slate md:text-6xl">
                <StatCounter
                  value={s.value}
                  suffix={s.suffix}
                  isYear={'isYear' in s ? (s.isYear as boolean) : false}
                />
              </div>
              <p className="mt-3 text-sm leading-snug text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-paper py-24 md:py-32">
        <div className="edge">
          <SectionHeading eyebrow="What guides us" title="How we work" className="max-w-2xl" />
          <Reveal stagger={0.08} className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => {
              const Icon = v.icon
              return (
                <RevealItem key={v.title}>
                  <div className="flex h-full flex-col rounded-2xl bg-white p-8 shadow-[0_20px_60px_-40px_rgba(51,63,72,0.5)]">
                    <Icon className="h-8 w-8 text-coral" strokeWidth={1.5} />
                    <h3 className="mt-6 font-display text-xl uppercase tracking-display text-slate">
                      {v.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-500">{v.body}</p>
                  </div>
                </RevealItem>
              )
            })}
          </Reveal>
        </div>
      </section>

      {/* Offices */}
      <section className="bg-white py-20 md:py-28">
        <div className="edge">
          <SectionHeading eyebrow="Where we are" title="Three offices, one team" className="max-w-2xl" />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {offices.map((o, i) => (
              <Reveal key={o.city} delay={i * 0.1}>
                <div className="flex h-full flex-col rounded-2xl border border-slate/10 p-8">
                  <span className="eyebrow text-coral">{o.region}</span>
                  <h3 className="mt-3 font-display text-3xl uppercase tracking-display text-slate">
                    {o.city}
                  </h3>
                  <address className="mt-4 not-italic text-sm leading-relaxed text-slate-500">
                    {o.address.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-14">
            <ButtonLink to="/contact" variant="primary">
              Get in touch
            </ButtonLink>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
