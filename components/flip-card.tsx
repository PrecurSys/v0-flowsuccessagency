'use client'

import { useState } from 'react'
import { Check, RotateCcw, Star } from 'lucide-react'
import type { Pack } from '@/lib/offers-data'

export function FlipCard({ pack }: { pack: Pack; kind: 'cm' | 'rc' }) {
  const [flipped, setFlipped] = useState(false)
  const isFeatured = pack.recommended

  return (
    <div className="h-[340px] [perspective:1000px]">
      <div
        className="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d]"
        style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
      >
        {/* FRONT */}
        <div
          className={`absolute inset-0 flex cursor-pointer flex-col rounded-3xl p-6 [backface-visibility:hidden] ${
            isFeatured ? 'bg-brand text-cream' : 'border border-line bg-background text-ink'
          }`}
          role="button"
          tabIndex={0}
          onClick={() => setFlipped(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              setFlipped(true)
            }
          }}
          aria-label={`Voir le détail du pack ${pack.name}`}
        >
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

          <p className={`text-xl font-medium ${isFeatured ? 'text-cream' : 'text-ink'}`}>
            {pack.name}
          </p>
          <p className={`mt-1 text-3xl font-medium leading-none ${isFeatured ? 'text-cream' : 'text-brand'}`}>
            {pack.price}
            <span className={`ml-1 text-[13px] font-normal ${isFeatured ? 'text-cream/60' : 'text-ink-muted'}`}>
              / mois
            </span>
          </p>

          <p className={`mt-3 text-[14px] leading-snug ${isFeatured ? 'text-cream/85' : 'text-ink-muted'}`}>
            {pack.hook}
          </p>

          <div className="mt-4 flex flex-col gap-1.5">
            {pack.items.slice(0, 3).map((item) => (
              <div key={item} className="flex items-start gap-2 text-[12px] leading-snug">
                <Check className={`mt-0.5 h-3 w-3 shrink-0 ${isFeatured ? 'text-cream/60' : 'text-brand'}`} strokeWidth={2.5} />
                <span className={isFeatured ? 'text-cream/80' : 'text-ink-muted'}>{item}</span>
              </div>
            ))}
          </div>

          <p className={`mt-auto pt-4 text-[12px] font-medium ${isFeatured ? 'text-cream/60' : 'text-ink-muted'}`}>
            Voir le détail →
          </p>
        </div>

        {/* BACK */}
        <div
          className={`absolute inset-0 flex flex-col rounded-3xl p-6 [backface-visibility:hidden] [transform:rotateY(180deg)] ${
            isFeatured ? 'bg-brand text-cream' : 'border border-line bg-background text-ink'
          }`}
        >
          <p className={`mb-3 text-[12px] italic leading-relaxed ${isFeatured ? 'text-cream/75' : 'text-ink-muted'}`}>
            {pack.idealFor}
          </p>

          <div className="flex-1 overflow-y-auto">
            {pack.inherits && (
              <p className={`mb-2 text-[12px] font-semibold uppercase tracking-[0.08em] ${isFeatured ? 'text-cream/50' : 'text-ink-muted'}`}>
                {pack.inherits}
              </p>
            )}
            <div className="flex flex-col gap-1.5">
              {pack.items.map((item) => (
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

          <div className="mt-4">
            <button
              onClick={() => setFlipped(false)}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition-opacity hover:opacity-80 ${
                isFeatured ? 'bg-cream/15 text-cream' : 'bg-cream-bg text-ink-muted'
              }`}
            >
              <RotateCcw className="h-3 w-3" /> Retour
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
