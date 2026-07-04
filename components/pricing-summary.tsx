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
    <section className="mx-auto max-w-5xl px-6 py-8 md:px-12">
      <ScrollReveal>
        <div className="rounded-2xl border border-brand/20 bg-brand/[0.03] px-6 py-6 md:px-8">
          <p className="mb-5 text-[12px] font-semibold uppercase tracking-[0.15em] text-brand">
            En résumé
          </p>
          <div className="grid gap-6 sm:grid-cols-3">
            {items.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand/10">
                    <Icon className="h-4 w-4 text-brand" strokeWidth={1.8} />
                  </div>
                  <div>
                    <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-ink-muted">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[15px] font-medium text-ink">{item.value}</p>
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
