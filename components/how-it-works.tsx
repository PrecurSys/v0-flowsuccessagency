'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ScrollReveal } from '@/components/scroll-reveal'

const steps = [
  {
    number: '01',
    label: 'Étape n°1',
    title: 'Premier échange',
    text: 'Un rendez-vous pour comprendre votre activité, vos clients, vos besoins et vos priorités. On pose les bases ensemble.',
    tags: ['Audit gratuit', 'Objectifs', 'Écoute'],
    image: '/images/steps/step-01.png',
  },
  {
    number: '02',
    label: 'Étape n°2',
    title: 'Recommandations',
    text: 'Je vous propose les actions adaptées à votre situation, votre secteur et vos objectifs. Pas de formule toute faite.',
    tags: ['Stratégie', 'Plan d\'action', 'Sur-mesure'],
    image: '/images/steps/step-02.png',
  },
  {
    number: '03',
    label: 'Étape n°3',
    title: 'Mise en place',
    text: 'Je prends en main les contenus et les actions définies ensemble, avec une organisation claire et un planning partagé.',
    tags: ['Création', 'Organisation', 'Lancement'],
    image: '/images/steps/step-03.png',
  },
  {
    number: '04',
    label: 'Étape n°4',
    title: 'Suivi',
    text: 'Vous recevez des points réguliers pour suivre ce qui avance, comprendre ce qui fonctionne et ajuster si besoin.',
    tags: ['Bilan mensuel', 'Ajustements', 'Résultats'],
    image: '/images/steps/step-04.png',
  },
]

export function HowItWorks() {
  const [active, setActive] = useState(0)
  const step = steps[active]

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

        {/* Card Anthéa-style */}
        <ScrollReveal>
          <div className="overflow-hidden rounded-[18px] bg-brand">
            <div className="flex flex-col md:flex-row md:h-[400px]">

              {/* Left — Image */}
              <div className="relative h-[240px] w-full shrink-0 overflow-hidden md:h-full md:w-[42%]">
                {steps.map((s, i) => (
                  <img
                    key={s.number}
                    src={s.image}
                    alt={s.title}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                      i === active ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ))}
              </div>

              {/* Right — Content */}
              <div className="flex flex-1 flex-col justify-between gap-6 p-6 md:p-10">

                {/* Step pills */}
                <div className="flex flex-wrap gap-2">
                  {steps.map((s, i) => (
                    <button
                      key={s.number}
                      onClick={() => setActive(i)}
                      className={`cursor-pointer rounded-[5px] px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.12em] transition-colors ${
                        i === active
                          ? 'bg-cream text-brand-deep'
                          : 'bg-white/15 text-cream/60 hover:bg-white/25 hover:text-cream/80'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                {/* Title + description */}
                <div className="flex-1">
                  <h3
                    key={step.number}
                    className="mb-4 font-serif text-[28px] font-light leading-tight text-cream md:text-[36px]"
                  >
                    {step.title}
                  </h3>
                  <p className="max-w-md text-[15px] leading-relaxed text-cream/85">
                    {step.text}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {step.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-cream/90 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-brand-deep" aria-hidden="true"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal className="mt-10 flex justify-center" delay={200}>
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
