import PageTransition from '@/components/PageTransition'
import SplitText from '@/components/SplitText'
import Reveal from '@/components/Reveal'
import { ButtonLink } from '@/components/Button'

export default function NotFound() {
  return (
    <PageTransition>
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-abyss text-white">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60vh] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal/20 blur-[130px]" />
        <div className="edge relative text-center">
          <span className="eyebrow text-teal-light">Error 404 · Off the chart</span>
          <SplitText
            as="h1"
            text="This page has drifted out to sea."
            className="h1 mx-auto mt-6 max-w-[16ch] justify-center uppercase"
          />
          <Reveal delay={0.3} className="mt-10 flex justify-center">
            <ButtonLink to="/" variant="primary">
              Back to safe harbour
            </ButtonLink>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  )
}
