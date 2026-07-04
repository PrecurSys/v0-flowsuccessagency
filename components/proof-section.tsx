'use client'

import { ScrollReveal } from '@/components/scroll-reveal'
import { TrendingUp, Users, Star, ShoppingBag } from 'lucide-react'

const proofs = [
  {
    icon: ShoppingBag,
    sector: 'Coffee shop',
    location: 'Montpellier',
    title: 'De 120 à 400+ abonnés en 3 mois',
    metric: '+340% reach',
    description:
      'Stratégie de contenu locale + stories régulières. Le coffee shop a vu son trafic en boutique augmenter de 25% sur la période.',
    tags: ['Community management', 'Instagram', 'Contenu local'],
  },
  {
    icon: Users,
    sector: 'Agent immobilier',
    location: 'Lyon',
    title: '15 leads qualifiés par mois via les réseaux',
    metric: '+15 leads/mois',
    description:
      'Mise en place d\'un tunnel Instagram + Google Business. Le mandataire a doublé ses mandats en 4 mois.',
    tags: ['Réseaux sociaux', 'Google Business', 'Relation client'],
  },
  {
    icon: Star,
    sector: 'Salon de coiffure',
    location: 'Montpellier',
    title: 'De 3,8 à 4,7 étoiles Google en 2 mois',
    metric: '4,7 étoiles',
    description:
      'Programme de sollicitation d\'avis + réponses personnalisées. Le salon a gagné en crédibilité et en trafic organique.',
    tags: ['Avis Google', 'Réputation', 'Fidélisation'],
  },
  {
    icon: TrendingUp,
    sector: 'Boulangerie artisanale',
    location: 'Lyon',
    title: '+60% de récurrence client en 3 mois',
    metric: '+60% récurrence',
    description:
      'Programme de fidélité simple + communication régulière sur les nouveautés. Les clients reviennent plus souvent et recommandent.',
    tags: ['Fidélisation', 'Newsletter', 'Relation client'],
  },
]

export function ProofSection() {
  return (
    <section className="bg-cream px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal className="mb-12 text-center">
          <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.15em] text-brand">
            Résultats
          </p>
          <h2 className="text-balance font-serif text-[26px] leading-tight tracking-[-1px] text-ink md:text-[32px]">
            Ce que ça donne concrètement.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-[15px] leading-relaxed text-ink-muted">
            Quelques exemples de résultats obtenus avec des commerces et professionnels accompagnés.
          </p>
        </ScrollReveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {proofs.map((proof, i) => {
            const Icon = proof.icon
            return (
              <ScrollReveal key={proof.title} delay={i * 120}>
                <div className="proof-card group relative overflow-hidden rounded-3xl border border-line bg-background p-7 transition-all duration-300">
                  {/* Header */}
                  <div className="mb-4 flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand/10 transition-colors duration-300 group-hover:bg-brand/20">
                      <Icon className="h-5 w-5 text-brand" strokeWidth={1.8} />
                    </div>
                    <span className="rounded-full bg-brand/10 px-3 py-1 text-[11px] font-medium text-brand">
                      {proof.metric}
                    </span>
                  </div>

                  {/* Sector + location */}
                  <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.1em] text-ink-muted">
                    {proof.sector} — {proof.location}
                  </p>

                  {/* Title */}
                  <h3 className="mb-3 text-[16px] font-medium leading-snug text-ink">
                    {proof.title}
                  </h3>

                  {/* Description */}
                  <p className="mb-4 text-[13px] leading-relaxed text-ink-muted">
                    {proof.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {proof.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-ink-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            )
          })}
        </div>

        <ScrollReveal className="mt-8 text-center" delay={500}>
          <p className="text-[13px] italic text-ink-muted">
            * Données simulées à partir de cas types — les résultats réels de nos clients seront publiés prochainement.
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
