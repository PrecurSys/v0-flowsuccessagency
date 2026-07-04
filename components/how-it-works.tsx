'use client'

import Link from 'next/link'
import { ArrowRight, CalendarCheck, Lightbulb, Rocket, TrendingUp } from 'lucide-react'
import { ScrollReveal } from '@/components/scroll-reveal'

const steps = [
  {
    icon: CalendarCheck,
    number: '01',
    title: 'Premier échange',
    text: 'Un rendez-vous pour comprendre votre activité, vos clients, vos besoins et vos priorités.',
  },
  {
    icon: Lightbulb,
    number: '02',
    title: 'Recommandations',
    text: 'Je vous propose les actions selon votre situation, votre secteur et vos objectifs.',
  },
  {
    icon: Rocket,
    number: '03',
    title: 'Mise en place',
    text: 'Je prends en main les contenus ou les actions définies ensemble, avec une organisation claire.',
  },
  {
    icon: TrendingUp,
    number: '04',
    title: 'Suivi',
    text: 'Vous recevez des points réguliers pour suivre ce qui avance, comprendre ce qui fonctionne et ajuster si besoin.',
  },
]

export function HowItWorks() {
  return (
    <section className="bg-background px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto max-w-5xl">

        <ScrollReveal className="mb-10 text-center">
          <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.15em] text-ink-muted">
            Comment ça se passe
          </p>
          <h2 className="text-balance font-serif text-[26px] leading-tight tracking-[-1px] text-ink md:text-[32px]">
            Du premier échange à la mise en place.
          </h2>
        </ScrollReveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <ScrollReveal key={step.number} delay={i * 100}>
                <div className="card-hover rounded-2xl border border-line bg-cream-bg p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/10">
                      <Icon className="h-4 w-4 text-brand" strokeWidth={1.8} />
                    </div>
                    <span className="font-serif text-2xl text-brand/40" aria-hidden="true">{step.number}</span>
                  </div>
                  <h3 className="mb-1.5 text-[14px] font-medium text-ink">{step.title}</h3>
                  <p className="text-[12px] leading-relaxed text-ink-muted">{step.text}</p>
                </div>
              </ScrollReveal>
            )
          })}
        </div>

        <ScrollReveal className="mt-10 flex justify-center" delay={450}>
          <Link
            href="/offres"
            className="btn-hover inline-flex items-center gap-2 rounded-full border border-brand px-7 py-3 text-[14px] font-medium text-brand transition-colors hover:bg-brand hover:text-cream"
          >
            Voir les offres <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>

      </div>
    </section>
  )
}
