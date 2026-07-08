import { ArrowUpRight } from 'lucide-react'
import PageTransition from '@/components/PageTransition'
import PageHero from '@/components/PageHero'
import Reveal, { RevealItem } from '@/components/Reveal'
import Media from '@/components/Media'
import { news } from '@/data/site'

export default function News() {
  const [featured, ...rest] = news.items

  return (
    <PageTransition>
      <PageHero eyebrow="News & insight" title="From the tide line" lede={news.intro} />

      <section className="bg-white py-16 md:py-24">
        <div className="edge">
          {/* Featured */}
          <Reveal>
            <a href={featured.url} target="_blank" rel="noreferrer noopener" className="group block">
              <div className="grid gap-8 overflow-hidden rounded-3xl border border-slate/10 lg:grid-cols-2">
                <div className="overflow-hidden">
                  <div className="h-full transition-transform duration-700 ease-premium group-hover:scale-105">
                    <Media
                      src={featured.image}
                      label={featured.title}
                      alt={featured.title}
                      ratio="aspect-[16/10] lg:aspect-auto lg:h-full"
                      rounded="rounded-none"
                      className="h-full"
                    />
                  </div>
                </div>
                <div className="flex flex-col justify-center p-8 md:p-12">
                  <div className="flex items-center gap-3">
                    <span className="eyebrow text-coral">{featured.category}</span>
                    <span className="text-xs uppercase tracking-eyebrow text-slate-300">Featured</span>
                  </div>
                  <h2 className="mt-5 font-display text-3xl uppercase leading-[0.95] tracking-display text-slate transition-colors group-hover:text-coral md:text-4xl">
                    {featured.title}
                  </h2>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-slate">
                    Read the article
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </a>
          </Reveal>

          {/* Grid */}
          <Reveal stagger={0.08} className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((item) => (
              <RevealItem key={item.title}>
                <a href={item.url} target="_blank" rel="noreferrer noopener" className="group block h-full">
                  <div className="overflow-hidden rounded-2xl">
                    <div className="transition-transform duration-700 ease-premium group-hover:scale-105">
                      <Media
                        src={item.image}
                        label={item.title}
                        alt={item.title}
                        ratio="aspect-[16/10]"
                        rounded="rounded-2xl"
                        overlay
                      />
                    </div>
                  </div>
                  <span className="eyebrow mt-5 block text-coral">{item.category}</span>
                  <h3 className="mt-2 font-display text-xl uppercase leading-tight tracking-display text-slate transition-colors group-hover:text-coral">
                    {item.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm text-slate-400 transition-colors group-hover:text-slate">
                    Read more
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </RevealItem>
            ))}
          </Reveal>

          <p className="mt-14 text-sm text-slate-400">
            Articles open on partrac.com — the full newsroom lives there.
          </p>
        </div>
      </section>
    </PageTransition>
  )
}
