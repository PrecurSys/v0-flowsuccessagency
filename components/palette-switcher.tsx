'use client'

import Link from 'next/link'

const options = [
  { href: '/apercu/terracotta', label: 'Terracotta', dot: '#c4522c' },
  { href: '/apercu/cognac', label: 'Cognac doré', dot: '#c07a28' },
  { href: '/', label: 'Actuelle (lavender)', dot: '#8b7fb0' },
]

export function PaletteSwitcher({ active }: { active: 'terracotta' | 'cognac' }) {
  return (
    <div className="sticky top-0 z-50 flex flex-wrap items-center justify-center gap-2 border-b border-line bg-cream px-4 py-2.5 text-ink">
      <span className="mr-1 text-[12px] font-medium uppercase tracking-[0.14em] text-ink-muted">
        Aperçu palette
      </span>
      {options.map((opt) => {
        const isActive = opt.href.includes(active)
        return (
          <Link
            key={opt.href}
            href={opt.href}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-[13px] transition-colors ${
              isActive
                ? 'border-brand bg-brand text-cream'
                : 'border-line bg-background text-ink hover:border-brand'
            }`}
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: opt.dot }}
              aria-hidden="true"
            />
            {opt.label}
          </Link>
        )
      })}
    </div>
  )
}
