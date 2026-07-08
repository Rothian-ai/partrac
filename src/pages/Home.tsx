import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import PageTransition from '@/components/PageTransition'
import VideoBackground from '@/components/VideoBackground'
import SplitText from '@/components/SplitText'
import Reveal, { RevealItem } from '@/components/Reveal'
import SectionHeading from '@/components/SectionHeading'
import StatCounter from '@/components/StatCounter'
import Media from '@/components/Media'
import { ButtonLink } from '@/components/Button'
import {
  company,
  stats,
  serviceGroups,
  sectors,
  projects,
  testimonials,
  vlidar,
  clients,
} from '@/data/site'

function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <VideoBackground src="/videos/hero-ocean.mp4" fallbackImage="/images/photos/offshore-wind.jpg" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/30 to-slate-900/80" />
        <div className="absolute inset-0 bg-abyss opacity-40 mix-blend-multiply" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 flex h-full flex-col">
        <div className="edge flex flex-1 flex-col justify-end pb-16 md:justify-center md:pb-0">
          <Reveal className="mb-6">
            <span className="eyebrow inline-flex items-center gap-3 text-teal-light">
              <span className="h-px w-10 bg-teal-light/60" />
              {company.kicker}
            </span>
          </Reveal>

          <SplitText
            as="h1"
            text={company.tagline}
            className="h-display max-w-[16ch] uppercase text-white"
            stagger={0.06}
          />

          <Reveal delay={0.4} className="mt-8 max-w-xl">
            <p className="text-lg leading-relaxed text-white/75">{company.intro}</p>
          </Reveal>

          <Reveal delay={0.55} className="mt-10 flex flex-wrap items-center gap-4">
            <ButtonLink to="/services" variant="primary">
              Explore our expertise
            </ButtonLink>
            <ButtonLink to="/v-lidar" variant="light">
              Discover V-LiDAR
            </ButtonLink>
          </Reveal>
        </div>

        <div className="edge hidden items-center justify-between pb-10 text-white/50 md:flex">
          <span className="flex items-center gap-2 text-xs uppercase tracking-eyebrow">
            <ArrowDown className="h-4 w-4 animate-bounce" /> Scroll to explore
          </span>
          <span className="text-xs uppercase tracking-eyebrow">{company.yearsLabel} years · science-led</span>
        </div>
      </motion.div>
    </section>
  )
}

function Positioning() {
  return (
    <section className="relative bg-white py-24 md:py-36">
      <div className="edge">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <span className="eyebrow mb-6 inline-flex items-center gap-2 text-coral">
              <span className="h-px w-8 bg-coral/60" /> Why Partrac
            </span>
            <h2 className="h2 uppercase text-slate">
              The very best data about the sea, the weather &amp; the seabed.
            </h2>
          </Reveal>
          <div className="flex flex-col justify-center">
            <Reveal delay={0.15}>
              <p className="text-xl leading-relaxed text-slate-600 md:text-2xl">
                {company.positioning}
              </p>
            </Reveal>
            <Reveal delay={0.3} className="mt-8">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 font-semibold text-slate transition-colors hover:text-coral"
              >
                Our story
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>
        </div>

        <Reveal stagger={0.12} className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-slate/10 bg-slate/10 lg:grid-cols-4">
          {stats.map((s) => (
            <RevealItem key={s.label} className="bg-white p-8 md:p-10">
              <div className="font-display text-5xl text-slate md:text-6xl">
                <StatCounter
                  value={s.value}
                  suffix={s.suffix}
                  isYear={'isYear' in s ? (s.isYear as boolean) : false}
                />
              </div>
              <p className="mt-3 text-sm leading-snug text-slate-500">{s.label}</p>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

function ServicesPreview() {
  return (
    <section className="relative overflow-hidden bg-paper py-24 md:py-36">
      <div className="edge">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="What we do"
            title="Two disciplines. One marine science team."
            className="max-w-2xl"
          />
          <Reveal delay={0.2}>
            <ButtonLink to="/services" variant="ghost">
              All services
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {serviceGroups.map((group, gi) => (
            <Reveal key={group.id} delay={gi * 0.1}>
              <Link
                to={`/services#${group.id}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-slate p-8 text-white transition-all duration-500 ease-premium hover:-translate-y-1 md:p-12"
              >
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-teal/30 blur-3xl transition-opacity duration-500 group-hover:opacity-100 md:opacity-60" />
                <span className="eyebrow text-teal-light">{group.eyebrow}</span>
                <h3 className="h3 mt-5 uppercase">{group.title}</h3>
                <p className="mt-4 max-w-md text-white/70">{group.lede}</p>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {group.services.slice(0, 5).map((s) => (
                    <li
                      key={s.title}
                      className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/70"
                    >
                      {s.title}
                    </li>
                  ))}
                  <li className="rounded-full border border-teal-light/40 px-3 py-1.5 text-xs text-teal-light">
                    +{group.services.length - 5} more
                  </li>
                </ul>
                <span className="mt-auto flex items-center gap-2 pt-10 text-sm font-semibold text-teal-light">
                  Explore {group.title}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function SectorsStrip() {
  return (
    <section className="relative overflow-hidden bg-white py-24 md:py-36">
      <div className="edge">
        <SectionHeading
          eyebrow="Sectors"
          title="Where our science makes the difference"
          lede="From the world’s largest offshore wind arrays to ports, cables, renewables and aquaculture — we deliver critical data across the marine economy."
          className="max-w-3xl"
        />
        <Reveal stagger={0.08} className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-slate/10 bg-slate/10 sm:grid-cols-2 lg:grid-cols-3">
          {sectors.map((sector) => {
            const Icon = sector.icon
            return (
              <RevealItem key={sector.title}>
                <Link
                  to="/sectors"
                  className="group flex h-full flex-col bg-white p-8 transition-colors duration-500 hover:bg-paper md:p-10"
                >
                  <Icon className="h-8 w-8 text-coral" strokeWidth={1.5} />
                  <h3 className="mt-6 font-display text-2xl uppercase tracking-display text-slate">
                    {sector.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">{sector.blurb}</p>
                </Link>
              </RevealItem>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}

function VLidarFeature() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section ref={ref} className="relative overflow-hidden bg-abyss py-24 text-white md:py-36">
      <div className="edge grid items-center gap-14 lg:grid-cols-2">
        <div>
          <Reveal>
            <img src="/logos/partrac-logo.svg" alt="" aria-hidden className="mb-8 hidden h-8 opacity-0" />
            <span className="eyebrow text-teal-light">Our technology</span>
          </Reveal>
          <SplitText as="h2" text={vlidar.headline} className="h1 mt-5 uppercase text-white" />
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-lg text-lg text-white/75">{vlidar.sub}</p>
          </Reveal>
          <Reveal stagger={0.1} className="mt-10 grid grid-cols-2 gap-6">
            {vlidar.specs.map((spec) => (
              <RevealItem key={spec.k}>
                <div className="text-gradient-teal font-display text-3xl uppercase">{spec.v}</div>
                <div className="mt-1 text-xs uppercase tracking-eyebrow text-white/50">{spec.k}</div>
              </RevealItem>
            ))}
          </Reveal>
          <Reveal delay={0.3} className="mt-10">
            <ButtonLink to="/v-lidar" variant="primary">
              Discover V-LiDAR
            </ButtonLink>
          </Reveal>
        </div>

        <motion.div style={{ y }} className="relative">
          <Media
            src={vlidar.heroImage}
            label="V-LiDAR floating buoy at sea"
            alt="The V-LiDAR floating LiDAR buoy deployed at sea"
            ratio="aspect-[4/5]"
            className="shadow-[0_40px_120px_-30px_rgba(0,0,0,0.6)]"
          />
          <div className="glass absolute -bottom-6 -left-6 hidden rounded-2xl p-5 sm:block">
            <div className="text-gradient-teal font-display text-4xl">20mo</div>
            <div className="text-xs uppercase tracking-eyebrow text-white/60">Deployment range</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function ProjectsPreview() {
  return (
    <section className="relative bg-white py-24 md:py-36">
      <div className="edge">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            title="Trusted on the projects that matter"
            className="max-w-2xl"
          />
          <Reveal delay={0.2}>
            <ButtonLink to="/projects" variant="ghost">
              View projects
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <Link to="/projects" className="group block">
                <div className="overflow-hidden rounded-2xl">
                  <div className="transition-transform duration-700 ease-premium group-hover:scale-105">
                    <Media
                      src={p.image}
                      label={`${p.title} — ${p.category}`}
                      alt={p.title}
                      ratio="aspect-[5/4]"
                      rounded="rounded-2xl"
                      overlay
                    />
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-between">
                  <span className="eyebrow text-coral">{p.category}</span>
                  <span className="text-xs text-slate-400">{p.location}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl uppercase tracking-display text-slate transition-colors group-hover:text-coral">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{p.summary}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-slate py-24 text-white md:py-36">
      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-teal/10 blur-[120px]" />
      <div className="edge relative">
        <SectionHeading eyebrow="In their words" title="Data our clients build on" tone="light" />
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.org} delay={i * 0.12}>
              <figure className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-12">
                <div className="font-display text-6xl leading-none text-teal-light">“</div>
                <blockquote className="-mt-4 text-xl leading-relaxed text-white/85 md:text-2xl">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-8 border-t border-white/10 pt-6">
                  <div className="font-semibold text-white">{t.org}</div>
                  <div className="text-sm text-white/50">{t.author}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <div className="mt-20">
          <p className="eyebrow mb-10 text-white/40">Trusted across the marine economy</p>
          <Reveal stagger={0.05} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {clients.slice(0, 12).map((c) => (
              <RevealItem key={c.name}>
                <div className="flex h-24 items-center justify-center rounded-xl bg-white p-5 transition-transform duration-500 ease-premium hover:-translate-y-1">
                  <img
                    src={c.logo}
                    alt={c.name}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain opacity-80 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0"
                  />
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <Positioning />
      <ServicesPreview />
      <SectorsStrip />
      <VLidarFeature />
      <ProjectsPreview />
      <Testimonials />
    </PageTransition>
  )
}
