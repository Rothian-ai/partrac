import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Check } from 'lucide-react'
import PageTransition from '@/components/PageTransition'
import VideoBackground from '@/components/VideoBackground'
import SplitText from '@/components/SplitText'
import Reveal, { RevealItem } from '@/components/Reveal'
import SectionHeading from '@/components/SectionHeading'
import Media from '@/components/Media'
import { ButtonLink } from '@/components/Button'
import { vlidar } from '@/data/site'

function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0])

  return (
    <section ref={ref} className="relative flex h-[100svh] min-h-[640px] items-center overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <VideoBackground
          src="/videos/vlidar-buoy.mp4"
          fallbackImage={vlidar.heroImage}
          label="V-LiDAR buoy footage — add /public/videos/vlidar-buoy.mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/85 via-slate-900/50 to-transparent" />
      </motion.div>

      <motion.div style={{ opacity }} className="edge relative z-10 text-white">
        <Reveal>
          <span className="eyebrow inline-flex items-center gap-3 text-teal-light">
            <span className="h-px w-10 bg-teal-light/60" /> Our technology · {vlidar.name}
          </span>
        </Reveal>
        <SplitText as="h1" text={vlidar.headline} className="h-display mt-6 max-w-[14ch] uppercase" stagger={0.05} />
        <Reveal delay={0.4} className="mt-8 max-w-xl">
          <p className="text-lg leading-relaxed text-white/75">{vlidar.sub}</p>
        </Reveal>
        <Reveal delay={0.55} className="mt-10 flex flex-wrap gap-4">
          <ButtonLink to="/contact" variant="primary">
            Request a demo
          </ButtonLink>
          <a
            href="#capabilities"
            className="inline-flex items-center rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-slate"
          >
            See capabilities
          </a>
        </Reveal>
      </motion.div>
    </section>
  )
}

export default function VLidar() {
  return (
    <PageTransition>
      <Hero />

      {/* Spec bar */}
      <section className="bg-abyss-deep py-14 text-white">
        <div className="edge grid grid-cols-2 gap-8 md:grid-cols-4">
          {vlidar.specs.map((s, i) => (
            <Reveal key={s.k} delay={i * 0.08}>
              <div className="text-gradient-teal font-display text-4xl uppercase md:text-5xl">{s.v}</div>
              <div className="mt-2 text-xs uppercase tracking-eyebrow text-white/50">{s.k}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section id="capabilities" className="scroll-mt-24 bg-white py-24 md:py-32">
        <div className="edge">
          <SectionHeading
            eyebrow="Why V-LiDAR"
            title="Safer, smarter, more reliable measurement"
            lede="Every element is engineered to reduce uncertainty and HSE risk while delivering bankable wind-resource data — backed by 20 years of metocean expertise."
            className="max-w-3xl"
          />
          <Reveal stagger={0.08} className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {vlidar.benefits.map((b) => (
              <RevealItem key={b.title}>
                <div className="group flex h-full flex-col rounded-3xl border border-slate/10 bg-paper p-8 transition-all duration-500 hover:-translate-y-1 hover:border-teal/30">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-deep text-white">
                    <Check className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl uppercase tracking-display text-slate">
                    {b.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">{b.body}</p>
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Split feature */}
      <section className="overflow-hidden bg-abyss py-24 text-white md:py-32">
        <div className="edge grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <Media
              src={vlidar.featureImage}
              label="V-LiDAR annotated cutaway — sensors, hull, power"
              alt="V-LiDAR data and sensor suite"
              ratio="aspect-square"
            />
          </Reveal>
          <div>
            <SplitText
              as="h2"
              text="A full metocean laboratory, floating at sea."
              className="h2 uppercase text-white"
            />
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-lg text-white/70">
                Dual-LiDAR capability, a full ADCP current-profiling suite, wave sensing, GNSS compass
                and a large hybrid power bank — with cloud-based QA and a full audit trail, delivered in
                real time over broadband satellite.
              </p>
            </Reveal>
            <Reveal stagger={0.06} className="mt-8 flex flex-col gap-3">
              {[
                'Both ZX & Windcube capable',
                '1 Hz raw data, delivered in real-time',
                'IEC 50-4 compliance with full documentation',
                'Hot-swappable parts & single lifting point',
              ].map((line) => (
                <RevealItem key={line}>
                  <div className="flex items-center gap-3 text-white/85">
                    <Check className="h-4 w-4 text-teal-light" />
                    {line}
                  </div>
                </RevealItem>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 md:py-32">
        <div className="edge flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <SplitText
            as="h2"
            text="Ready to de-risk your next campaign?"
            className="h2 max-w-2xl uppercase text-slate"
          />
          <ButtonLink to="/contact" variant="primary">
            Request a demo
          </ButtonLink>
        </div>
      </section>
    </PageTransition>
  )
}
