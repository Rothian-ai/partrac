import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import PageTransition from '@/components/PageTransition'
import PageHero from '@/components/PageHero'
import Reveal from '@/components/Reveal'
import Media from '@/components/Media'
import { sectors } from '@/data/site'

export default function Sectors() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Sectors"
        title="The marine economy runs on our data"
        lede="Since 2003 we’ve supported developers and engineers across the sectors shaping the future of the sea — from renewable energy to the ports that connect the world."
      />

      <section className="bg-white py-20 md:py-28">
        <div className="edge">
          <div className="grid gap-8 lg:grid-cols-2">
            {sectors.map((sector, i) => {
              const Icon = sector.icon
              const featured = i === 0
              return (
                <Reveal key={sector.title} delay={(i % 2) * 0.1} className={featured ? 'lg:col-span-2' : ''}>
                  <Link
                    to="/services"
                    className={`group relative flex h-full overflow-hidden rounded-3xl border border-slate/10 bg-paper transition-all duration-500 ease-premium hover:-translate-y-1 hover:shadow-[0_30px_80px_-40px_rgba(51,63,72,0.4)] ${
                      featured ? 'flex-col md:flex-row' : 'flex-col'
                    }`}
                  >
                    <div className={featured ? 'md:w-1/2' : ''}>
                      <Media
                        src={sector.image}
                        label={`${sector.title} — sector imagery`}
                        alt={sector.title}
                        ratio={featured ? 'aspect-[16/10] md:aspect-auto md:h-full' : 'aspect-[16/9]'}
                        rounded="rounded-none"
                        className="h-full"
                      />
                    </div>
                    <div className={`flex flex-1 flex-col p-8 md:p-10 ${featured ? 'justify-center' : ''}`}>
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-coral shadow-sm">
                          <Icon className="h-6 w-6" strokeWidth={1.5} />
                        </div>
                        {featured && <span className="eyebrow text-coral">Flagship sector</span>}
                      </div>
                      <h2 className="mt-6 font-display text-3xl uppercase tracking-display text-slate md:text-4xl">
                        {sector.title}
                      </h2>
                      <p className="mt-3 max-w-lg leading-relaxed text-slate-500">{sector.blurb}</p>
                      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate transition-colors group-hover:text-coral">
                        Related services
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
