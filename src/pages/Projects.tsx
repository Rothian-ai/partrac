import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import PageTransition from '@/components/PageTransition'
import PageHero from '@/components/PageHero'
import Media from '@/components/Media'
import { ButtonLink } from '@/components/Button'
import { projects } from '@/data/site'
import { cn } from '@/lib/utils'

export default function Projects() {
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.category)))],
    [],
  )
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <PageTransition>
      <PageHero
        eyebrow="Projects & clients"
        title="Critical data behind landmark projects"
        lede="From London Gateway and Liverpool2 to almost all UK offshore wind developments — a track record built on data our clients could build on."
      />

      <section className="bg-white py-16 md:py-24">
        <div className="edge">
          {/* Filter */}
          <div className="mb-12 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={cn(
                  'rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300',
                  active === c
                    ? 'border-slate bg-slate text-white'
                    : 'border-slate/15 text-slate-500 hover:border-slate/40 hover:text-slate',
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <motion.div layout className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((p) => (
                <motion.article
                  key={p.title}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="group cursor-pointer"
                >
                  <div className="overflow-hidden rounded-2xl">
                    <div className="transition-transform duration-700 ease-premium group-hover:scale-105">
                      <Media
                        src={p.image}
                        label={`${p.title}`}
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
                  <h2 className="mt-2 flex items-center gap-2 font-display text-2xl uppercase tracking-display text-slate transition-colors group-hover:text-coral">
                    {p.title}
                    <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{p.summary}</p>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section className="bg-paper py-24 md:py-32">
        <div className="edge flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <h2 className="h3 max-w-2xl uppercase text-slate">
            Your project could be next.
          </h2>
          <ButtonLink to="/contact" variant="primary">
            Discuss your project
          </ButtonLink>
        </div>
      </section>
    </PageTransition>
  )
}
