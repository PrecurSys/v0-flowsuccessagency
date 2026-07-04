import {
  Coffee, Scissors, ShoppingBag, Cake,
  Home, Building, Users, Key
} from 'lucide-react'
import { ScrollReveal } from '@/components/scroll-reveal'
import type { TargetProfile } from '@/lib/offers-data'

const iconMap: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  coffee: Coffee,
  scissors: Scissors,
  'shopping-bag': ShoppingBag,
  cake: Cake,
  home: Home,
  building: Building,
  users: Users,
  key: Key,
}

export function TargetProfiles({ profiles }: { profiles: TargetProfile[] }) {
  return (
    <section className="mx-auto max-w-5xl px-6 py-12 md:px-12">
      <ScrollReveal>
        <p className="mb-2 text-[12px] font-medium uppercase tracking-[0.15em] text-brand">
          Pour qui ?
        </p>
        <h2 className="mb-8 font-serif text-[26px] leading-tight tracking-[-1px] text-ink md:text-[32px]">
          Ces offres sont faites pour vous si...
        </h2>
      </ScrollReveal>
      <div className="grid gap-4 sm:grid-cols-2">
        {profiles.map((profile, i) => {
          const Icon = iconMap[profile.icon] ?? Coffee
          return (
            <ScrollReveal key={profile.title} delay={i * 80}>
              <div className="flex items-start gap-4 rounded-2xl border border-line bg-cream-bg p-6 transition-colors hover:border-brand/30">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/10">
                  <Icon className="h-5 w-5 text-brand" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="font-serif text-[16px] text-ink">{profile.title}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-muted">
                    {profile.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          )
        })}
      </div>
    </section>
  )
}
