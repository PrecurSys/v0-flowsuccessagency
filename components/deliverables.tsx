import {
  Palette, Calendar, Camera, MessageCircle, BarChart, Heart,
  Star, Mail
} from 'lucide-react'
import { ScrollReveal } from '@/components/scroll-reveal'
import type { Deliverable } from '@/lib/offers-data'

const iconMap: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  palette: Palette,
  calendar: Calendar,
  camera: Camera,
  'message-circle': MessageCircle,
  'bar-chart': BarChart,
  heart: Heart,
  star: Star,
  mail: Mail,
}

export function DeliverablesSection({ deliverables }: { deliverables: Deliverable[] }) {
  return (
    <section className="mx-auto max-w-5xl px-6 py-12 md:px-12">
      <ScrollReveal>
        <p className="mb-2 text-[12px] font-medium uppercase tracking-[0.15em] text-brand">
          Ce que vous recevez
        </p>
        <h2 className="mb-8 font-serif text-[26px] leading-tight tracking-[-1px] text-ink md:text-[32px]">
          Tout est inclus, rien à gérer.
        </h2>
      </ScrollReveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {deliverables.map((d, i) => {
          const Icon = iconMap[d.icon] ?? Palette
          return (
            <ScrollReveal key={d.label} delay={i * 60}>
              <div className="card-hover rounded-2xl border border-line bg-background p-6">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10">
                  <Icon className="h-5 w-5 text-brand" strokeWidth={1.7} />
                </div>
                <p className="font-serif text-[16px] text-ink">{d.label}</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-muted">
                  {d.description}
                </p>
              </div>
            </ScrollReveal>
          )
        })}
      </div>
    </section>
  )
}
