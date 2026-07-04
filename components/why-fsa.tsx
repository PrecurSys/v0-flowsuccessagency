'use client'

import { User, Layers, BarChart2, MapPin } from 'lucide-react'
import { ScrollReveal } from '@/components/scroll-reveal'

const reasons = [
  {
    icon: User,
    title: 'Une seule interlocutrice',
    text: "Du premier échange jusqu'au suivi, c'est Marion qui vous accompagne. Pas de transfert entre équipes, pas de perte d'information.",
  },
  {
    icon: Layers,
    title: 'Une double expertise',
    text: "3 ans d'expérience à la croisée du community management et de la relation client — deux disciplines que peu d'agences maîtrisent ensemble.",
  },
  {
    icon: BarChart2,
    title: 'Une approche inspirée du Customer Success',
    text: "Des méthodes habituellement réservées aux grandes entreprises, adaptées à la réalité des indépendants et des commerces de proximité.",
  },
  {
    icon: MapPin,
    title: 'Une présence locale',
    text: "Accompagnement en présentiel à Montpellier et Lyon selon vos besoins. Je connais ces marchés, leurs codes et leurs clients.",
  },
]

export function WhyFSA() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16 md:px-12 md:py-20">
      <ScrollReveal className="mb-10 text-center">
        <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.15em] text-ink-muted">
          Pourquoi Flow Success Agency
        </p>
        <h2 className="text-balance font-serif text-[26px] leading-tight tracking-[-1px] text-ink md:text-[32px]">
          Ce qui nous différencie.
        </h2>
      </ScrollReveal>

      <div className="grid gap-5 sm:grid-cols-2">
        {reasons.map((reason, i) => {
          const Icon = reason.icon
          return (
            <ScrollReveal key={reason.title} delay={i * 100}>
              <div className="card-hover rounded-3xl border border-line bg-cream-bg/60 p-7">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-brand/10">
                  <Icon className="h-5 w-5 text-brand" strokeWidth={1.8} />
                </div>
                <h3 className="mb-2 text-[15px] font-medium text-ink">{reason.title}</h3>
                <p className="text-[14px] leading-relaxed text-ink-muted">{reason.text}</p>
              </div>
            </ScrollReveal>
          )
        })}
      </div>
    </section>
  )
}
