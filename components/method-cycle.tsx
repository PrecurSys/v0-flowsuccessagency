import { Eye, Sparkles, Users, RefreshCw, Phone, ArrowRight } from 'lucide-react'

type Tone = 'cm' | 'both' | 'rc'

const toneBg: Record<Tone, string> = {
  cm: 'bg-brand',
  both: 'bg-brand-dark',
  rc: 'bg-teal',
}

const steps: { icon: typeof Eye; name: string; tag: string; tone: Tone }[] = [
  { icon: Eye, name: 'Visibilité', tag: 'CM', tone: 'cm' },
  { icon: Sparkles, name: 'Attraction', tag: 'CM', tone: 'cm' },
  { icon: Users, name: 'Premier contact', tag: 'CM + RC', tone: 'both' },
  { icon: RefreshCw, name: 'Fidélisation', tag: 'Relation client', tone: 'rc' },
  { icon: Phone, name: 'Recommandation', tag: 'Relation client', tone: 'rc' },
]

export function MethodCycle() {
  return (
    <section className="bg-cream-bg px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.15em] text-ink-muted">La méthode</p>
        <h2 className="text-balance font-serif text-2xl leading-tight text-ink md:text-[28px]">
          Community management + relation client — pourquoi les deux ?
        </h2>
        <p className="mt-4 text-pretty text-[15px] leading-relaxed text-ink-muted">
          Le community management attire et donne envie. La relation client fidélise et transforme vos clients en
          ambassadeurs. Ensemble, ils couvrent tout le cycle.
        </p>
      </div>

      <div className="mx-auto flex max-w-4xl items-start justify-center gap-1 overflow-x-auto pb-2">
        {steps.map((step, i) => {
          const Icon = step.icon
          return (
            <div key={step.name} className="flex items-start gap-1">
              <div className="flex min-w-[92px] flex-col items-center gap-2">
                <div className={`flex h-12 w-12 items-center justify-center rounded-full ${toneBg[step.tone]}`}>
                  <Icon className="h-5 w-5 text-cream" strokeWidth={1.6} />
                </div>
                <span className="text-center text-xs font-medium text-ink">{step.name}</span>
                <span className="text-center text-[10px] text-ink-muted">{step.tag}</span>
              </div>
              {i < steps.length - 1 && <ArrowRight className="mt-4 h-5 w-5 shrink-0 text-line" />}
            </div>
          )
        })}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
        <LegendItem color="bg-brand" label="Community management" />
        <LegendItem color="bg-brand-dark" label="Les deux" />
        <LegendItem color="bg-teal" label="Relation client" />
      </div>
    </section>
  )
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2 text-xs text-ink-muted">
      <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
      {label}
    </div>
  )
}
