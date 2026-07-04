'use client'

import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { ScrollReveal } from '@/components/scroll-reveal'

export function CtaSection() {
  return (
    <section id="contact" className="bg-brand px-6 py-16 text-center md:px-12 md:py-20">
      <ScrollReveal>
        <div className="mx-auto max-w-xl">
          <h2 className="text-balance font-serif text-[26px] tracking-[-1px] text-cream md:text-[32px]">
            Prêt(e) à changer la donne&nbsp;?
          </h2>
          <p className="mt-4 text-pretty text-[15px] leading-relaxed text-cream/90">
            Un premier échange gratuit pour parler de votre activité, comprendre ce qui bloque
            et identifier les actions concrètes qui peuvent faire la différence.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/rendez-vous"
              className="btn-hover inline-flex items-center gap-2 rounded-full bg-cream px-8 py-3.5 text-[15px] font-medium text-brand shadow-lg shadow-black/10"
            >
              Je veux en parler <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/offres"
              className="btn-hover inline-flex items-center gap-2 rounded-full border border-cream/30 px-8 py-3.5 text-[15px] font-medium text-cream"
            >
              <MessageCircle className="h-4 w-4" /> Voir les accompagnements
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
