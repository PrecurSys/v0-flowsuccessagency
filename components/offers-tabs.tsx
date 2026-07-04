'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Eye, Heart } from 'lucide-react'
import { sectors, data, type SectorKey } from '@/lib/offers-data'

const sectorMeta: Record<SectorKey, { href: string; icon: typeof Eye; color: string }> = {
  local: {
    href: '/offres/commerces-de-proximite',
    icon: Eye,
    color: 'bg-brand',
  },
  realestate: {
    href: '/offres/professionnels-de-limmobilier',
    icon: Heart,
    color: 'bg-brand-deep',
  },
}

export function OffersTabs() {
  const [active, setActive] = useState<SectorKey>('local')
  const d = data[active]
  const meta = sectorMeta[active]

  return (
    <section className="mx-auto max-w-5xl px-6 pb-6 md:px-12">
      {/* Tab buttons */}
      <div className="mb-8 flex flex-wrap gap-2">
        {sectors.map((s) => (
          <button
            key={s.key}
            onClick={() => setActive(s.key)}
            className={`rounded-full border px-5 py-2.5 text-[13px] font-medium transition-colors ${
              active === s.key
                ? 'border-brand bg-brand text-cream'
                : 'border-line bg-transparent text-ink-muted hover:border-brand hover:text-brand'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="grid gap-5 md:grid-cols-2">
        {/* CM card */}
        <Link
          href={`${meta.href}#offres`}
          className={`group flex flex-col rounded-3xl p-8 transition-opacity hover:opacity-90 ${meta.color}`}
        >
          <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15">
            <Eye className="h-5 w-5 text-cream" strokeWidth={1.8} />
          </div>
          <p className="font-serif text-xl leading-snug text-cream">
            Être visible
          </p>
          <p className="mt-3 flex-1 text-[13px] leading-relaxed text-cream/75">
            {d.cmIntro}
          </p>
          <p className="mt-4 text-[12px] font-medium uppercase tracking-[0.08em] text-cream/50">
            À partir de {d.cm[0].price}/mois
          </p>
          <div className="mt-4 flex items-center gap-1.5 text-[13px] font-medium text-cream">
            Voir les offres{" "}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </div>
        </Link>

        {/* RC card */}
        <Link
          href={`${meta.href}#offres`}
          className="group flex flex-col rounded-3xl border border-line bg-cream-bg p-8 transition-opacity hover:opacity-90"
        >
          <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-brand/10">
            <Heart className="h-5 w-5 text-brand" strokeWidth={1.8} />
          </div>
          <p className="font-serif text-xl leading-snug text-ink">
            Créer du lien
          </p>
          <p className="mt-3 flex-1 text-[13px] leading-relaxed text-ink-muted">
            {d.rcIntro}
          </p>
          <p className="mt-4 text-[12px] font-medium uppercase tracking-[0.08em] text-ink-muted">
            À partir de {d.rc[0].price}/mois
          </p>
          <div className="mt-4 flex items-center gap-1.5 text-[13px] font-medium text-brand">
            Voir les offres{" "}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </div>
        </Link>
      </div>
    </section>
  )
}
