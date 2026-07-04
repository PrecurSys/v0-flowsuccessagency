'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ScrollReveal } from '@/components/scroll-reveal'
import { useEffect, useRef } from 'react'

export function AboutTeaser() {
  const imgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const el = imgRef.current
    if (!el) return

    const onScroll = () => {
      const rect = el.getBoundingClientRect()
      const center = rect.top + rect.height / 2
      const viewCenter = window.innerHeight / 2
      const offset = (center - viewCenter) * 0.06
      el.style.transform = `translateY(${offset}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section className="mx-auto max-w-5xl px-6 py-16 md:px-12 md:py-20">
      <div className="grid items-center gap-10 md:grid-cols-[0.85fr_1.15fr]">
        <ScrollReveal>
          <div ref={imgRef} className="overflow-hidden rounded-3xl border border-line will-change-transform">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/marion-portrait.jpg"
              alt="Marion Junique — Flow Success Agency"
              className="aspect-[3/4] w-full object-cover"
            />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.15em] text-brand">
            À propos
          </p>
          <h2 className="text-balance font-serif text-[26px] leading-tight tracking-[-1px] text-ink md:text-[32px]">
            La visibilité ne suffit pas.
            <br />
            Ce qui fait grandir un business,
            <br />
            c&apos;est la relation qui dure.
          </h2>
          <p className="mt-5 text-pretty text-[15px] leading-relaxed text-ink-muted">
            Après plusieurs années en relation client et community management, j&apos;ai créé Flow
            Success Agency avec une conviction : attirer de nouveaux clients, c&apos;est bien —
            mais structurer l&apos;expérience client, renforcer la confiance et encourager la
            recommandation, c&apos;est ce qui fait vraiment grandir une activité.
          </p>
          <p className="mt-3 text-pretty text-[15px] leading-relaxed text-ink-muted">
            J&apos;accompagne les commerces de proximité et les professionnels de l&apos;immobilier
            à Montpellier et Lyon. C&apos;est moi qui vous accompagne, du premier échange jusqu&apos;au
            suivi — une seule interlocutrice, impliquée dans votre projet.
          </p>
          <Link
            href="/a-propos"
            className="btn-hover mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-brand"
          >
            En savoir plus <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  )
}
