import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Linkedin, MapPin, Check } from 'lucide-react'
import PageTransition from '@/components/PageTransition'
import PageHero from '@/components/PageHero'
import Reveal from '@/components/Reveal'
import Placeholder from '@/components/Placeholder'
import { Button } from '@/components/Button'
import { company, offices } from '@/data/site'
import { cn } from '@/lib/utils'

const inputBase =
  'peer w-full border-0 border-b border-slate/20 bg-transparent px-0 pb-3 pt-6 text-slate outline-none transition-colors placeholder-transparent focus:border-coral'
const labelBase =
  'pointer-events-none absolute left-0 top-6 text-slate-400 transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-focus:text-coral peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs'

function Field({
  id,
  label,
  type = 'text',
  required,
}: {
  id: string
  label: string
  type?: string
  required?: boolean
}) {
  return (
    <div className="relative">
      <input id={id} name={id} type={type} required={required} placeholder={label} className={inputBase} />
      <label htmlFor={id} className={labelBase}>
        {label}
        {required && ' *'}
      </label>
    </div>
  )
}

export default function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Frontend-only demo: no backend wired up. Swap for your form endpoint.
    setSent(true)
  }

  return (
    <PageTransition>
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about your marine project"
        lede="Tell us what you’re planning. Our specialists will help you scope the data and advice you need — at any stage of your project."
      />

      <section className="bg-white py-20 md:py-28">
        <div className="edge grid gap-16 lg:grid-cols-[1fr_0.85fr]">
          {/* Form */}
          <Reveal>
            <div className="rounded-3xl border border-slate/10 bg-paper p-8 md:p-12">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-start gap-4 py-10"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-coral text-white">
                    <Check className="h-6 w-6" />
                  </div>
                  <h2 className="font-display text-3xl uppercase tracking-display text-slate">
                    Thank you
                  </h2>
                  <p className="max-w-sm text-slate-500">
                    Your enquiry has been captured. A Partrac specialist will be in touch shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} className="flex flex-col gap-8">
                  <div className="grid gap-8 sm:grid-cols-2">
                    <Field id="firstName" label="First name" required />
                    <Field id="lastName" label="Last name" required />
                  </div>
                  <Field id="company" label="Company" />
                  <div className="grid gap-8 sm:grid-cols-2">
                    <Field id="email" label="Email" type="email" required />
                    <Field id="phone" label="Phone number" type="tel" />
                  </div>
                  <div className="relative">
                    <select
                      id="enquiry"
                      name="enquiry"
                      defaultValue=""
                      required
                      className="w-full border-0 border-b border-slate/20 bg-transparent px-0 pb-3 pt-6 text-slate outline-none focus:border-coral"
                    >
                      <option value="" disabled>
                        How can we help? *
                      </option>
                      <option>Sales / Consultation</option>
                      <option>Media Enquiry</option>
                      <option>Something Else</option>
                    </select>
                  </div>
                  <div className="relative">
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Message"
                      className={cn(inputBase, 'resize-none')}
                    />
                    <label htmlFor="message" className={labelBase}>
                      Message
                    </label>
                  </div>
                  <div>
                    <Button type="submit" variant="primary" magnetic={false}>
                      Send enquiry
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          {/* Direct details */}
          <Reveal delay={0.15}>
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="font-display text-2xl uppercase tracking-display text-slate">
                  Speak to us directly
                </h2>
                <div className="mt-6 flex flex-col gap-4">
                  <a
                    href={`mailto:${company.email}`}
                    className="group flex items-center gap-4 text-slate-600 transition-colors hover:text-coral"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-paper text-teal-deep">
                      <Mail className="h-5 w-5" />
                    </span>
                    {company.email}
                  </a>
                  <a
                    href={`tel:${company.phone.replace(/\s/g, '')}`}
                    className="group flex items-center gap-4 text-slate-600 transition-colors hover:text-coral"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-paper text-teal-deep">
                      <Phone className="h-5 w-5" />
                    </span>
                    {company.phone}
                  </a>
                  <a
                    href={company.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center gap-4 text-slate-600 transition-colors hover:text-coral"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-paper text-teal-deep">
                      <Linkedin className="h-5 w-5" />
                    </span>
                    Follow us on LinkedIn
                  </a>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {offices.map((o) => (
                  <div key={o.city} className="rounded-2xl border border-slate/10 p-6">
                    <div className="flex items-center gap-2 text-coral">
                      <MapPin className="h-4 w-4" />
                      <span className="eyebrow">{o.city}</span>
                    </div>
                    <address className="mt-3 not-italic text-sm leading-relaxed text-slate-500">
                      {o.address.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                ))}
              </div>

              <Placeholder label="Interactive office map — Devon, Newcastle & Edinburgh" ratio="aspect-[16/9]" />
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  )
}
