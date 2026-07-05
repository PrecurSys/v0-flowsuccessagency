'use client'

import { XCircle, CheckCircle } from 'lucide-react'
import { ScrollReveal } from '@/components/scroll-reveal'
import { costOfInaction } from '@/lib/offers-data-v2'

export function CostOfInaction() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16 md:px-12 md:py-20">
      <ScrollReveal>
        <p className="mb-2 text-[12px] font-medium uppercase tracking-[0.15em] text-brand">
          Avant de choisir
        </p>
        <h2 className="mb-10 max-w-lg font-serif text-[26px] leading-tight tracking-[-1px] text-ink md:text-[32px]">
          Ce que ca coute de ne rien faire.
        </h2>
      </ScrollReveal>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Sans */}
        <ScrollReveal>
          <div className="rounded-2xl border border-line bg-white p-6 shadow-sm md:p-8">
            <p className="mb-5 flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
              <XCircle className="h-4 w-4" strokeWidth={1.8} />
              Sans accompagnement
            </p>
            <div className="flex flex-col gap-4">
              {costOfInaction.map((row, i) => (
                <p key={i} className="text-[14px] leading-relaxed text-ink-muted">
                  {row.without}
                </p>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Avec */}
        <ScrollReveal delay={120}>
          <div className="rounded-2xl border border-brand/20 bg-brand/[0.04] p-6 md:p-8">
            <p className="mb-5 flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-brand">
              <CheckCircle className="h-4 w-4" strokeWidth={1.8} />
              Avec Flow Success
            </p>
            <div className="flex flex-col gap-4">
              {costOfInaction.map((row, i) => (
                <p key={i} className="text-[14px] leading-relaxed text-ink">
                  {row.with}
                </p>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>

      <ScrollReveal delay={200}>
        <p className="mt-8 text-center text-[15px] font-medium text-ink">
          Pret a changer ca ? Voici comment on travaille ensemble.
        </p>
      </ScrollReveal>
    </section>
  )
}
