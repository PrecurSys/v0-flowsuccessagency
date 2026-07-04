'use client'

import { useState } from 'react'
import { data, sectors, pricingNote, type SectorKey } from '@/lib/offers-data'
import { FlipCard } from '@/components/flip-card'

function PartHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-6 mt-2">
      <h2 className="font-serif text-2xl text-ink md:text-[28px]">{title}</h2>
      <p className="mt-2 text-[14px] text-ink-muted">{subtitle}</p>
      <span className="mt-3 block h-0.5 w-12 rounded-full bg-brand" />
    </div>
  )
}

export function OffersSection({ fixedSector }: { fixedSector?: SectorKey }) {
  const [sector, setSector] = useState<SectorKey>(fixedSector ?? 'local')
  const d = data[sector]

  return (
    <section id="offres" className="mx-auto max-w-5xl px-6 pb-10 pt-4 md:px-12 md:pb-14">
      {!fixedSector && (
        <div className="mb-10 flex flex-wrap gap-2">
          {sectors.map((s) => (
            <button
              key={s.key}
              onClick={() => setSector(s.key)}
              className={`rounded-full border px-4 py-2 text-xs transition-colors ${
                sector === s.key
                  ? 'border-brand bg-brand text-cream'
                  : 'border-line bg-transparent text-ink-muted hover:border-brand hover:text-brand'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}

      {/* Être visible */}
      <PartHeader
        title="Être visible"
        subtitle="Pour construire une présence Instagram claire, régulière et cohérente."
      />
      <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {d.cm.map((pack) => (
          <FlipCard key={pack.name} pack={pack} kind="cm" />
        ))}
      </div>

      {/* Créer du lien */}
      <PartHeader
        title="Créer du lien"
        subtitle="Pour mieux suivre vos clients, encourager la recommandation et renforcer la confiance."
      />
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {d.rc.map((pack) => (
          <FlipCard key={pack.name} pack={pack} kind="rc" />
        ))}
      </div>

      {/* Combiner */}
      <div className="mb-6 rounded-2xl border border-line bg-cream-bg px-6 py-5">
        <p className="text-[14px] font-medium text-ink">Combiner les deux accompagnements</p>
        <p className="mt-1 text-[13px] text-ink-muted">
          Les offres peuvent être combinées selon vos besoins, avec un tarif préférentiel.
        </p>
      </div>

      <p className="text-xs text-ink-muted">{pricingNote}</p>
    </section>
  )
}
