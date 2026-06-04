'use client'

import { useState } from 'react'
import { Info, Star, Gift } from 'lucide-react'
import { data, sectors, pricingNote, type SectorKey, type Module } from '@/lib/offers-data'
import { FlipCard } from '@/components/flip-card'

function ModuleGroup({ title, modules }: { title: string; modules: Module[] }) {
  return (
    <div className="rounded-3xl border border-line bg-cream-bg px-7 py-3">
      <p className="border-b border-line py-3 text-[11px] font-medium uppercase tracking-[0.1em] text-ink-muted">
        {title}
      </p>
      {modules.map((mod, i) => (
          <div
            key={mod.label}
            className={`flex items-start justify-between gap-3 py-3 ${
              i < modules.length - 1 ? 'border-b border-line' : ''
            }`}
          >
            <div>
              <p className="text-[13px] font-medium text-ink">{mod.label}</p>
              <p className="mt-0.5 text-[12px] leading-snug text-ink-muted">{mod.benefit}</p>
            </div>
            <span className="shrink-0 text-[13px] font-medium text-brand">{mod.price}</span>
          </div>
      ))}
    </div>
  )
}

function PartHeader({ title }: { title: string }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
        {title}
      </span>
      <span className="h-px flex-1 bg-line" />
    </div>
  )
}

export function OffersSection() {
  const [sector, setSector] = useState<SectorKey>('local')
  const d = data[sector]

  return (
    <section id="offres" className="mx-auto max-w-5xl px-6 py-16 md:px-12 md:py-20">
      <div className="mb-6">
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.15em] text-ink-muted">Les offres</p>
        <h2 className="mb-3 font-serif text-2xl text-ink md:text-[28px]">Une offre adaptée à votre secteur</h2>
        <p className="max-w-xl text-[15px] leading-relaxed text-ink-muted">
          Chaque offre peut être souscrite seule ou combinée. On part de là où vous en êtes.
        </p>
      </div>

      <div className="mb-6 flex items-center gap-2 text-xs text-ink-muted">
        <Info className="h-3.5 w-3.5 text-brand" />
        Chaque offre peut être souscrite individuellement — aucune obligation de combiner.
      </div>

      {/* Sector tabs */}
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

      {/* Community management */}
      <PartHeader title="Community management" />
      <p className="mb-6 max-w-xl text-[15px] leading-relaxed text-ink-muted">{d.cmIntro}</p>
      <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {d.cm.map((pack) => (
          <FlipCard key={pack.name} pack={pack} kind="cm" />
        ))}
      </div>

      {/* Relation client */}
      <PartHeader title="Relation client" />
      <p className="mb-6 max-w-xl text-[15px] leading-relaxed text-ink-muted">{d.rcIntro}</p>
      <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {d.rc.map((pack) => (
          <FlipCard key={pack.name} pack={pack} kind="rc" />
        ))}
      </div>

      {/* Combos */}
      <PartHeader title="Offres combinées" />
      <p className="mb-5 text-[15px] leading-relaxed text-ink-muted">
        Combinez le community management et la relation client : jusqu&apos;à 15 % de réduction, et une campagne SMS
        offerte chaque mois sur le combo recommandé.
      </p>
      <div className="mb-6 flex flex-col gap-2.5">
        {d.combos.map((combo) => (
          <div
            key={combo.name}
            className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-6 py-4 ${
              combo.featured ? 'border-brand bg-brand/[0.06]' : 'border-line bg-cream-bg'
            }`}
          >
            <div>
              <p className="mb-0.5 flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.1em] text-brand">
                {combo.featured && <Star className="h-2.5 w-2.5 fill-brand" />}
                {combo.featured ? 'Combo recommandé' : 'Combo'}
              </p>
              <p className="text-sm font-medium text-ink">{combo.name}</p>
              {combo.bonus && (
                <p className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-teal">
                  <Gift className="h-3 w-3" />
                  {combo.bonus}
                </p>
              )}
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[13px] text-ink-muted line-through">{combo.original}</span>
              <span className="text-2xl font-medium text-brand">
                {combo.price} <span className="text-xs font-normal text-ink-muted">/ mois</span>
              </span>
              <span className="rounded-full bg-brand px-2.5 py-1 text-[10px] font-semibold text-cream">
                {combo.save}
              </span>
            </div>
          </div>
        ))}
      </div>
      <p className="mb-12 text-xs text-ink-muted">{pricingNote}</p>

      {/* Modules */}
      <PartHeader title="Modules additionnels" />
      <p className="mb-5 text-[15px] leading-relaxed text-ink-muted">
        À la demande, en complément de votre offre. Facturés ponctuellement, sans abonnement.
      </p>
      <div className="grid max-w-3xl gap-4 sm:grid-cols-2">
        <ModuleGroup
          title="Communication digitale"
          modules={d.modules.filter((m) => m.kind === 'digital')}
        />
        <ModuleGroup
          title="Supports physiques"
          modules={d.modules.filter((m) => m.kind === 'print')}
        />
      </div>
    </section>
  )
}
