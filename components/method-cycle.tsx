'use client'

import { Eye, Sparkles, Users, RefreshCw, Phone } from 'lucide-react'
import { ScrollReveal } from '@/components/scroll-reveal'

const steps = [
  { icon: Eye, name: 'Visibilité' },
  { icon: Sparkles, name: 'Intérêt' },
  { icon: Users, name: 'Premier contact' },
  { icon: RefreshCw, name: 'Relation durable' },
  { icon: Phone, name: 'Recommandation' },
]

export function MethodCycle() {
  return (
    <section className="bg-cream-bg px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto max-w-5xl">

        <ScrollReveal className="mb-12 text-center">
          <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.15em] text-brand">
            Ma méthode
          </p>
          <h2 className="text-balance font-serif text-[26px] leading-tight tracking-[-1px] text-ink md:text-[32px]">
            Relier visibilité et relation client.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-[15px] leading-relaxed text-ink-muted">
            Publier davantage ne suffit pas. Une présence efficace capte l&apos;attention, instaure
            la confiance et donne envie de revenir. C&apos;est pourquoi j&apos;associe community
            management et relation client, afin de penser l&apos;ensemble de l&apos;expérience,
            du premier regard jusqu&apos;à la recommandation.
          </p>
        </ScrollReveal>

        <div className="flex items-start overflow-x-auto pb-2">
          {steps.flatMap((step, i) => {
            const Icon = step.icon
            const els = [
              <ScrollReveal
                key={step.name}
                delay={i * 120}
                className="flex min-w-[90px] flex-shrink-0 flex-col items-center gap-2.5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand transition-transform duration-300 hover:scale-110">
                  <Icon className="h-5 w-5 text-cream" strokeWidth={1.6} />
                </div>
                <span className="text-center text-[13px] font-medium leading-tight text-ink">
                  {step.name}
                </span>
              </ScrollReveal>,
            ]
            if (i < steps.length - 1) {
              els.push(
                <div key={`c${i}`} className="mt-6 h-px min-w-4 flex-1 bg-brand/20" />,
              )
            }
            return els
          })}
        </div>

      </div>
    </section>
  )
}
