'use client'

import { useState } from 'react'
import { Check, ChevronDown, Star } from 'lucide-react'
import type { Pack } from '@/lib/offers-data'

export function FlipCard({ pack }: { pack: Pack; kind: 'cm' | 'rc' }) {
  const [expanded, setExpanded] = useState(false)
  const isFeatured = pack.recommended

  return (
    <div
      className={`flex flex-col rounded-3xl p-6 transition-colors ${
        isFeatured ? 'bg-brand text-cream' : 'border border-line bg-background text-ink'
      }`}
    >
      {/* Header */}
      <div className="mb-3 flex items-start justify-between gap-2">
        <p className={`text-[10px] font-medium uppercase tracking-[0.12em] ${isFeatured ? 'text-cream/50' : 'text-ink-muted'}`}>
          {pack.tag}
        </p>
        {isFeatured && (
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-cream px-2 py-0.5 text-[10px] font-semibold text-brand">
            <Star className="h-2.5 w-2.5 fill-brand" /> Recommandé
          </span>
        )}
      </div>

      {/* Name + Price */}
      <p className={`text-xl font-medium ${isFeatured ? 'text-cream' : 'text-ink'}`}>
        {pack.name}
      </p>
      <p className={`mt-1 text-3xl font-medium leading-none ${isFeatured ? 'text-cream' : 'text-brand'}`}>
        {pack.price}
        <span className={`ml-1 text-[13px] font-normal ${isFeatured ? 'text-cream/60' : 'text-ink-muted'}`}>
          / mois
        </span>
      </p>

      {/* Hook */}
      <p className={`mt-3 text-[14px] leading-snug ${isFeatured ? 'text-cream/85' : 'text-ink-muted'}`}>
        {pack.hook}
      </p>

      {/* Preview items (always visible) */}
      <div className="mt-4 flex flex-col gap-1.5">
        {pack.items.slice(0, 3).map((item) => (
          <div key={item} className="flex items-start gap-2 text-[12px] leading-snug">
            <Check className={`mt-0.5 h-3 w-3 shrink-0 ${isFeatured ? 'text-cream/60' : 'text-brand'}`} strokeWidth={2.5} />
            <span className={isFeatured ? 'text-cream/80' : 'text-ink-muted'}>{item}</span>
          </div>
        ))}
      </div>

      {/* Expandable detail */}
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <div className="pt-3">
            {/* Ideal for */}
            <p className={`mb-3 text-[12px] italic leading-relaxed ${isFeatured ? 'text-cream/75' : 'text-ink-muted'}`}>
              {pack.idealFor}
            </p>

            {/* Inherits label */}
            {pack.inherits && (
              <p className={`mb-2 text-[12px] font-semibold uppercase tracking-[0.08em] ${isFeatured ? 'text-cream/50' : 'text-ink-muted'}`}>
                {pack.inherits}
              </p>
            )}

            {/* Remaining items */}
            <div className="flex flex-col gap-1.5">
              {pack.items.slice(3).map((item) => (
                <div key={item} className="flex items-start gap-2 text-[12px] leading-snug">
                  <Check className={`mt-0.5 h-3 w-3 shrink-0 ${isFeatured ? 'text-cream/60' : 'text-brand'}`} strokeWidth={2.5} />
                  <span className={isFeatured ? 'text-cream/85' : 'text-ink-muted'}>{item}</span>
                </div>
              ))}
              {pack.exclusive?.map((item) => (
                <div key={item} className="flex items-start gap-2 text-[12px] leading-snug">
                  <Star className={`mt-0.5 h-3 w-3 shrink-0 fill-current ${isFeatured ? 'text-cream/80' : 'text-brand'}`} strokeWidth={0} />
                  <span className={`font-medium ${isFeatured ? 'text-cream' : 'text-ink'}`}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Toggle button */}
      <button
        onClick={() => setExpanded(!expanded)}
        className={`mt-4 flex cursor-pointer items-center gap-1.5 self-start rounded-full px-4 py-2 text-[12px] font-medium transition-colors ${
          isFeatured
            ? 'bg-cream/15 text-cream hover:bg-cream/25'
            : 'bg-cream-bg text-ink-muted hover:bg-brand/5 hover:text-brand'
        }`}
        aria-expanded={expanded}
        aria-label={expanded ? `Masquer le détail du pack ${pack.name}` : `Voir le détail du pack ${pack.name}`}
      >
        {expanded ? 'Masquer' : 'Voir le détail'}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
      </button>
    </div>
  )
}
