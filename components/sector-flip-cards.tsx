'use client'

import { useState } from 'react'
import { Coffee, Scissors, ShoppingBag, Home, Wrench } from 'lucide-react'
import { ScrollReveal } from '@/components/scroll-reveal'

const sectors = [
  {
    icon: Home,
    label: 'Immobilier',
    phrase: 'Vos anciens clients deviennent vos meilleurs apporteurs.',
  },
  {
    icon: Coffee,
    label: 'Restauration',
    phrase: 'Votre terrasse ne desemplit pas, meme en semaine.',
  },
  {
    icon: Scissors,
    label: 'Beaute & bien-etre',
    phrase: 'Votre agenda se remplit sans courir apres les clients.',
  },
  {
    icon: ShoppingBag,
    label: 'Commerce',
    phrase: 'Les curieux deviennent des habitues.',
  },
  {
    icon: Wrench,
    label: 'Artisans',
    phrase: 'Votre savoir-faire parle pour vous, en ligne aussi.',
  },
]

function FlipSectorCard({
  sector,
  delay,
}: {
  sector: (typeof sectors)[number]
  delay: number
}) {
  const [flipped, setFlipped] = useState(false)
  const Icon = sector.icon

  return (
    <ScrollReveal delay={delay}>
      <div
        className="group cursor-pointer [perspective:600px]"
        onClick={() => setFlipped(!flipped)}
        onMouseEnter={() => setFlipped(true)}
        onMouseLeave={() => setFlipped(false)}
      >
        <div
          className={`relative h-40 w-full transition-transform duration-500 [transform-style:preserve-3d] ${
            flipped ? '[transform:rotateY(180deg)]' : ''
          }`}
        >
          {/* Front */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-white shadow-sm [backface-visibility:hidden]">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10">
              <Icon className="h-6 w-6 text-brand" strokeWidth={1.6} />
            </div>
            <p className="text-[14px] font-medium text-ink">{sector.label}</p>
          </div>

          {/* Back */}
          <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-brand p-5 [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <p className="text-center text-[14px] leading-relaxed font-medium text-cream">
              {sector.phrase}
            </p>
          </div>
        </div>
      </div>
    </ScrollReveal>
  )
}

export function SectorFlipCards() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-12 md:px-12 md:py-16">
      <ScrollReveal>
        <p className="mb-8 text-center text-[15px] text-ink-muted">
          Quel que soit votre m&eacute;tier, la m&eacute;thode s&apos;adapte &agrave; votre activit&eacute;.
        </p>
      </ScrollReveal>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
        {sectors.map((s, i) => (
          <FlipSectorCard key={s.label} sector={s} delay={i * 80} />
        ))}
      </div>
    </section>
  )
}
