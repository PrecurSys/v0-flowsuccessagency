'use client'

import Link from 'next/link'
import { ArrowRight, Calendar } from 'lucide-react'
import { useEffect, useRef } from 'react'

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    requestAnimationFrame(() => el.classList.add('is-visible'))

    // Parallax on decorative blobs
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const blobs = el.querySelectorAll<HTMLElement>('.hero-blob')
    const onScroll = () => {
      const y = window.scrollY * 0.15
      blobs.forEach((blob, i) => {
        const direction = i === 0 ? -1 : 1
        blob.style.transform = `translateY(${y * direction}px)`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="hero-section relative overflow-hidden bg-cream px-6 py-20 md:px-12 md:py-28"
    >
      {/* Decorative background shape */}
      <div className="hero-blob pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-brand/[0.04] blur-3xl will-change-transform" />
      <div className="hero-blob pointer-events-none absolute -bottom-20 -left-20 h-[300px] w-[300px] rounded-full bg-brand/[0.03] blur-2xl will-change-transform" />

      <div className="relative mx-auto max-w-4xl text-center">
        <h1 className="hero-title font-serif text-[36px] font-normal leading-[1.15] tracking-[-1.5px] text-ink md:text-[52px] md:tracking-[-2.5px]">
          La visibilité attire.
          <br />
          <span className="text-brand">La fidélité</span> fait vivre un business.
        </h1>

        <p className="hero-subtitle mx-auto mt-6 max-w-2xl text-pretty text-[16px] leading-relaxed text-ink-muted md:text-[18px]">
          Vous tenez un commerce de proximité ou vous êtes professionnel de
          l&apos;immobilier&nbsp;? Je vous aide à être visible, à faire revenir vos clients
          et à en faire vos meilleurs ambassadeurs.
        </p>

        <div className="hero-ctas mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/offres"
            className="btn-hover inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 text-[15px] font-medium text-cream shadow-lg shadow-brand/20"
          >
            Voir les offres <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/rendez-vous"
            className="btn-hover inline-flex items-center gap-2 rounded-full border border-ink/15 px-8 py-3.5 text-[15px] font-medium text-ink"
          >
            <Calendar className="h-4 w-4" /> Prendre rendez-vous
          </Link>
        </div>
      </div>
    </section>
  )
}
