'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, Star, ArrowRight, Sparkles } from 'lucide-react'
import { ScrollReveal } from '@/components/scroll-reveal'
import { tiers } from '@/lib/offers-data-v2'

function formatPrice(price: number, discount: boolean): string {
  const final = discount ? Math.round((price * 0.9) / 10) * 10 : price
  return `${final.toLocaleString('fr-FR')}\u202F€`
}

export function PricingCards() {
  const [annual, setAnnual] = useState(true) // 6 mois pre-selected (Default Effect)

  return (
    <section id="offres" className="mx-auto max-w-5xl px-6 py-16 md:px-12 md:py-20">
      <ScrollReveal>
        <p className="mb-2 text-center text-[12px] font-medium uppercase tracking-[0.15em] text-brand">
          Les offres
        </p>
        <h2 className="mb-4 text-center font-serif text-[26px] leading-tight tracking-[-1px] text-ink md:text-[32px]">
          Quel accompagnement vous correspond ?
        </h2>
      </ScrollReveal>

      {/* Toggle engagement */}
      <ScrollReveal>
        <div className="mb-10 flex items-center justify-center gap-3">
          <button
            onClick={() => setAnnual(false)}
            className={`cursor-pointer rounded-full px-5 py-3 text-[13px] font-medium transition-colors ${
              !annual
                ? 'bg-brand text-cream'
                : 'border border-line text-ink-muted hover:border-brand hover:text-brand'
            }`}
          >
            Mensuel
          </button>
          <button
            onClick={() => setAnnual(true)}
            className={`cursor-pointer rounded-full px-5 py-3 text-[13px] font-medium transition-colors ${
              annual
                ? 'bg-brand text-cream'
                : 'border border-line text-ink-muted hover:border-brand hover:text-brand'
            }`}
          >
            6 mois (-10%)
          </button>
        </div>
      </ScrollReveal>

      {/* 3 Cards */}
      <div className="grid items-center gap-5 md:grid-cols-3">
        {tiers.map((tier, i) => {
          const isRec = tier.recommended
          return (
            <ScrollReveal key={tier.name} delay={i * 100}>
              <div
                className={`relative flex flex-col rounded-3xl p-7 ${
                  isRec
                    ? 'border-2 border-brand bg-brand text-cream shadow-xl shadow-brand/15 md:-my-3 md:py-10'
                    : 'border border-line bg-white text-ink shadow-sm'
                }`}
              >
                {/* Badge */}
                {isRec && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1 rounded-full bg-cream px-4 py-1 text-[11px] font-semibold text-brand shadow-sm">
                    <Star className="h-3 w-3 fill-brand" /> Recommande
                  </span>
                )}

                {/* Name */}
                <p className={`text-[12px] font-medium uppercase tracking-[0.12em] ${isRec ? 'text-cream/50' : 'text-ink-muted'}`}>
                  {tier.name}
                </p>

                {/* Hook */}
                <p className={`mt-2 font-serif text-lg leading-snug ${isRec ? 'text-cream' : 'text-ink'}`}>
                  {tier.hook}
                </p>

                {/* Price */}
                <div className="mt-4">
                  <p className={`text-3xl font-medium ${isRec ? 'text-cream' : 'text-brand'}`}>
                    <span className={`text-[13px] font-normal ${isRec ? 'text-cream/60' : 'text-ink-muted'}`}>
                      a partir de{' '}
                    </span>
                    {formatPrice(tier.price, annual)}
                    <span className={`ml-1 text-[13px] font-normal ${isRec ? 'text-cream/60' : 'text-ink-muted'}`}>
                      /mois
                    </span>
                  </p>
                  {annual && (
                    <p className={`mt-1 text-[11px] ${isRec ? 'text-cream/50' : 'text-ink-muted'}`}>
                      Engagement 6 mois · -10%
                    </p>
                  )}
                </div>

                {/* Description */}
                <p className={`mt-4 text-[13px] leading-relaxed ${isRec ? 'text-cream/80' : 'text-ink-muted'}`}>
                  {tier.description}
                </p>

                {/* Items */}
                <div className="mt-5 flex flex-1 flex-col gap-2">
                  {tier.items.map((item) => {
                    const isLabel = item.endsWith(':')
                    return (
                      <div key={item} className="flex items-start gap-2 text-[12px] leading-snug">
                        {isLabel ? (
                          <span className={`font-semibold uppercase tracking-[0.06em] ${isRec ? 'text-cream/50' : 'text-ink-muted'}`}>
                            {item}
                          </span>
                        ) : (
                          <>
                            <Check
                              className={`mt-0.5 h-3 w-3 shrink-0 ${isRec ? 'text-cream/60' : 'text-brand'}`}
                              strokeWidth={2.5}
                            />
                            <span className={isRec ? 'text-cream/85' : 'text-ink-muted'}>{item}</span>
                          </>
                        )}
                      </div>
                    )
                  })}
                </div>

                {/* CTA */}
                <Link
                  href="/rendez-vous"
                  className={`mt-6 flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[14px] font-medium transition-opacity hover:opacity-90 ${
                    isRec
                      ? 'bg-cream text-brand shadow-lg shadow-black/10'
                      : 'bg-brand text-cream'
                  }`}
                >
                  {tier.cta} <ArrowRight className="h-4 w-4" />
                </Link>

                {/* Risk reversal */}
                <p className={`mt-2 text-center text-[11px] ${isRec ? 'text-cream/40' : 'text-ink-muted'}`}>
                  Gratuit, sans engagement
                </p>
              </div>
            </ScrollReveal>
          )
        })}
      </div>

      {/* Besoin ponctuel — discret */}
      <ScrollReveal delay={350}>
        <div className="mt-8 flex items-center justify-center gap-3 rounded-2xl border border-line bg-cream-bg px-6 py-5">
          <Sparkles className="h-5 w-5 shrink-0 text-brand" strokeWidth={1.8} />
          <p className="text-[13px] text-ink-muted">
            <span className="font-medium text-ink">Besoin ponctuel ?</span>{' '}
            Newsletter, campagne SMS, shooting supplementaire —{' '}
            <Link href="/rendez-vous" className="font-medium text-brand underline-offset-2 hover:underline">
              on en parle
            </Link>
            .
          </p>
        </div>
      </ScrollReveal>

      {/* Note TVA */}
      <p className="mt-4 text-center text-[11px] text-ink-muted">
        Tarifs en euros nets de TVA — TVA non applicable, art. 293 B du CGI.
      </p>
    </section>
  )
}
