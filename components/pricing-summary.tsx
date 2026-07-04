import { Clock, Zap, CreditCard } from 'lucide-react'
import { ScrollReveal } from '@/components/scroll-reveal'
import type { PricingSummary } from '@/lib/offers-data'

export function PricingSummaryBlock({ data }: { data: PricingSummary }) {
  const items = [
    { icon: Clock, label: 'Engagement', value: data.engagement },
    { icon: Zap, label: 'Délai', value: data.delay },
    { icon: CreditCard, label: 'Tarif', value: data.priceRange },
  ]

  return (
    <section className="mx-auto max-w-5xl px-6 py-16 md:px-12 md:py-20">
      <ScrollReveal>
        <div className="rounded-2xl bg-brand px-6 py-8 md:px-10 md:py-10">
          <p className="mb-6 text-[12px] font-semibold uppercase tracking-[0.15em] text-cream/60">
            En résumé
          </p>
          <div className="grid gap-6 sm:grid-cols-3">
            {items.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cream/15">
                    <Icon className="h-4 w-4 text-cream" strokeWidth={1.8} />
                  </div>
                  <div>
                    <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-cream/60">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[15px] font-medium text-cream">{item.value}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
