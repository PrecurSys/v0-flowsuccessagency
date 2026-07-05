import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Calendar } from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { ScrollReveal } from '@/components/scroll-reveal'
import { CostOfInaction } from '@/components/cost-of-inaction'
import { PricingCards } from '@/components/pricing-cards'
import { Testimonials } from '@/components/testimonials'
import { OffersQuiz } from '@/components/offers-quiz'
import { SectorFlipCards } from '@/components/sector-flip-cards'

export const metadata: Metadata = {
  title: 'Offres — Accompagnement digital pour professionnels | Flow Success Agency',
  description:
    'Community management et relation client pour professionnels. 3 formules adaptees a votre niveau de maturite digitale. Premier echange gratuit.',
  alternates: { canonical: 'https://flow-success-agency.fr/offres' },
}

export default function OffresPage() {
  return (
    <main className="min-h-screen bg-cream">
      <SiteNav />

      {/* Hero */}
      <section className="bg-cream px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-serif text-[32px] font-normal leading-[1.15] tracking-[-1.5px] text-ink md:text-[48px] md:tracking-[-2px]">
            L&apos;accompagnement digital qui vous am&egrave;ne{' '}
            <span className="text-brand">des clients</span>.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-[16px] leading-relaxed text-ink-muted">
            Pr&eacute;sence en ligne, r&eacute;seaux sociaux, fid&eacute;lisation — on g&egrave;re tout
            pour que vous puissiez vous concentrer sur ce que vous faites le mieux.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/rendez-vous"
              className="btn-hover inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 text-[15px] font-medium text-cream shadow-lg shadow-brand/20"
            >
              Prendre RDV — gratuit <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#offres"
              className="btn-hover inline-flex items-center gap-2 rounded-full border border-ink/15 px-8 py-3.5 text-[15px] font-medium text-ink"
            >
              <Calendar className="h-4 w-4" /> Voir les offres
            </a>
          </div>
        </div>
      </section>

      {/* Pour qui — cartes retournables */}
      <SectorFlipCards />

      {/* Ce que ca coute de ne rien faire */}
      <CostOfInaction />

      {/* 3 Offres */}
      <PricingCards />

      {/* Quiz Cialdini */}
      <OffersQuiz />

      {/* Temoignages */}
      <Testimonials />

      {/* CTA final */}
      <section className="bg-brand px-6 py-16 text-center md:px-12 md:py-20">
        <ScrollReveal>
          <div className="mx-auto max-w-xl">
            <h2 className="text-balance font-serif text-[26px] tracking-[-1px] text-cream md:text-[32px]">
              Un premier &eacute;change, gratuit et sans engagement.
            </h2>
            <p className="mt-4 text-pretty text-[15px] leading-relaxed text-cream/90">
              On prend 15 minutes pour d&eacute;couvrir votre activit&eacute;, comprendre vos besoins
              et voir ce qu&apos;on peut faire ensemble. Pas de jargon, pas de pression —
              juste une conversation.
            </p>
            <Link
              href="/rendez-vous"
              className="btn-hover mt-8 inline-flex items-center gap-2 rounded-full bg-cream px-8 py-3.5 text-[15px] font-medium text-brand shadow-lg shadow-black/10"
            >
              Prendre RDV — c&apos;est gratuit <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="mt-3 text-[12px] text-cream/50">
              Par t&eacute;l&eacute;phone ou visio, comme vous pr&eacute;f&eacute;rez.
            </p>
          </div>
        </ScrollReveal>
      </section>

      <SiteFooter />
    </main>
  )
}
