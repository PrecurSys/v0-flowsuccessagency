'use client'

import { useState } from 'react'
import { Check, Star, Lightbulb, ArrowRight, RotateCcw } from 'lucide-react'
import type { Pack } from '@/lib/offers-data'

export function FlipCard({ pack, kind }: { pack: Pack; kind: 'cm' | 'rc' }) {
  const [flipped, setFlipped] = useState(false)
  const height = kind === 'cm' ? 'h-[420px]' : 'h-[350px]'

  return (
    <div
      className={`flip-perspective cursor-pointer ${height}`}
      onClick={() => setFlipped((f) => !f)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          setFlipped((f) => !f)
        }
      }}
      aria-label={`${pack.name} — voir le détail`}
    >
      <div className={`flip-inner ${flipped ? 'is-flipped' : ''}`}>
        {/* FRONT */}
        <div className="flip-face flex flex-col justify-between overflow-hidden rounded-3xl bg-brand p-7 shadow-sm">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.1em] text-cream/50">{pack.tag}</p>
            <div className="mt-1 flex items-center gap-2">
              <span className="text-lg font-medium text-cream">{pack.name}</span>
              {pack.recommended && (
                <span className="flex items-center gap-1 rounded-full bg-cream px-2.5 py-0.5 text-[10px] font-semibold text-brand">
                  <Star className="h-2.5 w-2.5 fill-brand" /> Recommandé
                </span>
              )}
            </div>
          </div>

          <p className="mt-auto pt-6 font-serif text-xl leading-snug text-cream">{pack.hook}</p>

          <div className="flex items-end justify-between pt-5">
            <div className="text-3xl font-medium leading-none text-cream">
              {pack.price} <span className="text-[13px] font-normal text-gold">/ mois</span>
            </div>
            <span className="flex items-center gap-1 text-[11px] text-cream/40">
              Voir le détail <ArrowRight className="h-3 w-3" />
            </span>
          </div>
        </div>

        {/* BACK */}
        <div className="flip-face flip-face-back flex flex-col justify-between overflow-hidden rounded-3xl border border-line bg-white p-6">
          <div className="flex min-h-0 flex-col">
            <p className="text-[10px] font-medium uppercase tracking-[0.1em] text-brand">{pack.tag}</p>
            <p className="mb-3 mt-1 text-base font-medium text-ink">{pack.name}</p>
            <div className="flex flex-col gap-1.5 overflow-y-auto">
              {pack.inherits && (
                <p className="mb-0.5 text-[11px] font-semibold text-brand-dark">{pack.inherits}</p>
              )}
              {pack.items.map((item) => (
                <div key={item} className="flex items-start gap-2 text-xs leading-snug text-ink">
                  <Check className="mt-0.5 h-3 w-3 shrink-0 text-brand" strokeWidth={3} />
                  {item}
                </div>
              ))}
              {pack.exclusive?.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2 text-xs font-medium leading-snug text-brand-dark"
                >
                  <Star className="mt-0.5 h-3 w-3 shrink-0 fill-gold text-brand" strokeWidth={2} />
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-2.5 flex items-start gap-1.5 rounded-xl bg-brand/[0.07] px-3 py-2.5 text-[11px] leading-relaxed text-brand-dark">
              <Lightbulb className="mt-0.5 h-3 w-3 shrink-0" />
              {pack.result}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
            <div className="text-xl font-medium text-brand">
              {pack.price} <span className="text-[11px] font-normal text-ink-muted">/ mois</span>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation()
                setFlipped(false)
              }}
              className="flex items-center gap-1 text-[11px] text-ink-muted transition-colors hover:text-ink"
            >
              <RotateCcw className="h-3 w-3" /> Retourner
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
