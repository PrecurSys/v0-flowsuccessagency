import { AlertTriangle, TrendingDown, CheckCircle } from 'lucide-react'
import { ScrollReveal } from '@/components/scroll-reveal'
import type { ProblemSolution } from '@/lib/offers-data'

export function ProblemSolutionBlock({ data }: { data: ProblemSolution }) {
  const steps = [
    {
      icon: AlertTriangle,
      label: 'Le problème',
      text: data.problem,
      iconColor: 'text-brand-deep',
      bg: 'bg-brand/[0.04]',
      border: 'border-brand/15',
    },
    {
      icon: TrendingDown,
      label: 'La conséquence',
      text: data.consequence,
      iconColor: 'text-brand-dark',
      bg: 'bg-brand/[0.07]',
      border: 'border-brand/20',
    },
    {
      icon: CheckCircle,
      label: 'La solution',
      text: data.solution,
      iconColor: 'text-brand',
      bg: 'bg-brand/[0.10]',
      border: 'border-brand/30',
    },
  ]

  return (
    <section className="mx-auto max-w-5xl px-6 py-16 md:px-12 md:py-20">
      <div className="grid gap-4 md:grid-cols-3">
        {steps.map((step, i) => {
          const Icon = step.icon
          return (
            <ScrollReveal key={step.label} delay={i * 120}>
              <div className={`relative rounded-2xl border ${step.border} ${step.bg} p-6`}>
                <div className="mb-3 flex items-center gap-2">
                  <Icon className={`h-5 w-5 ${step.iconColor}`} strokeWidth={1.8} />
                  <p className={`text-[12px] font-semibold uppercase tracking-[0.1em] ${step.iconColor}`}>
                    {step.label}
                  </p>
                </div>
                <p className="text-[14px] leading-relaxed text-ink-muted">{step.text}</p>
                {i < 2 && (
                  <div className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-ink-muted md:flex">
                    &rarr;
                  </div>
                )}
              </div>
            </ScrollReveal>
          )
        })}
      </div>
    </section>
  )
}
