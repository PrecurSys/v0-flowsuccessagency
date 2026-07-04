'use client'

import { Star } from 'lucide-react'
import { ScrollReveal } from '@/components/scroll-reveal'
import { useState } from 'react'

const testimonials = [
  {
    name: 'Sophie M.',
    role: 'Gérante de salon de coiffure',
    location: 'Montpellier',
    stars: 5,
    text: "Avant Marion, je postais quand j'y pensais. Maintenant j'ai un vrai fil conducteur sur Instagram, mes clientes me disent qu'elles voient mes publications. Et surtout, elles reviennent plus souvent.",
  },
  {
    name: 'Thomas R.',
    role: 'Mandataire immobilier',
    location: 'Lyon',
    text: "Je ne comprenais pas pourquoi mes annonces ne généraient pas de contacts. Marion a restructuré ma présence en ligne et mis en place un suivi client simple. En 3 mois, j'ai doublé mes prises de mandats.",
    stars: 5,
  },
  {
    name: 'Camille D.',
    role: 'Propriétaire de coffee shop',
    location: 'Montpellier',
    text: "Ce que j'apprécie c'est qu'on ne parle pas juste de likes. Marion m'a aidé à comprendre ce qui fait revenir un client et comment le mesurer. Le bouche-à-oreille a explosé depuis qu'on travaille ensemble.",
    stars: 5,
  },
]

export function Testimonials() {
  const [active, setActive] = useState(0)

  return (
    <section className="bg-cream-bg px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal className="mb-10 text-center">
          <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.15em] text-ink-muted">
            Ils témoignent
          </p>
          <h2 className="text-balance font-serif text-[26px] leading-tight tracking-[-1px] text-ink md:text-[32px]">
            Ce que disent mes clients.
          </h2>
        </ScrollReveal>

        {/* Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 120}>
              <button
                type="button"
                onClick={() => setActive(i)}
                className={`card-hover w-full rounded-3xl border p-7 text-left transition-colors duration-300 ${
                  active === i
                    ? 'border-brand/30 bg-background shadow-lg shadow-brand/5'
                    : 'border-line bg-background'
                }`}
              >
                {/* Avatar initials */}
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-[14px] font-medium text-cream">
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-[14px] font-medium text-ink">{t.name}</p>
                    <p className="text-[11px] text-ink-muted">{t.role} — {t.location}</p>
                  </div>
                </div>

                {/* Stars */}
                <div className="mb-3 flex gap-0.5">
                  {[...Array(t.stars)].map((_, j) => (
                    <Star key={j} className="h-3.5 w-3.5 fill-brand text-brand" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-pretty text-[13px] leading-relaxed text-ink-muted">
                  &laquo;&nbsp;{t.text}&nbsp;&raquo;
                </p>
              </button>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-6 text-center" delay={400}>
          <p className="text-[12px] italic text-ink-muted">
            * Témoignages simulés — les retours réels seront ajoutés prochainement.
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
