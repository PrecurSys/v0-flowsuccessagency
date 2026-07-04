'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ScrollReveal } from '@/components/scroll-reveal'

export function CtaSection() {
  return (
    <section id="contact" className="bg-brand px-6 py-16 text-center md:px-12 md:py-20">
      <ScrollReveal>
        <div className="mx-auto max-w-xl">
          <h2 className="text-balance font-serif text-[26px] tracking-[-1px] text-cream md:text-[32px]">
            Vous voulez faire le point&nbsp;?
          </h2>
          <p className="mt-4 text-pretty text-[15px] leading-relaxed text-cream/80">
            Réservez un créneau pour parler de votre activité, de votre visibilité et des actions
            qui pourraient vous aider à avancer plus clairement.
          </p>
          <Link
            href="/rendez-vous"
            className="btn-hover mt-8 inline-flex items-center gap-2 rounded-full bg-cream px-8 py-3.5 text-[15px] font-medium text-brand shadow-lg shadow-black/10"
          >
            Prendre rendez-vous <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </ScrollReveal>
    </section>
  )
}
