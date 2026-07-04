'use client'

import { Eye, Sparkles, Users, RefreshCw, Phone } from 'lucide-react'
import { ScrollReveal } from '@/components/scroll-reveal'
import { useEffect, useRef } from 'react'

const steps = [
  { icon: Eye, name: 'Visibilité', desc: 'Être vu par les bonnes personnes' },
  { icon: Sparkles, name: 'Intérêt', desc: 'Capter l\'attention et donner envie' },
  { icon: Users, name: 'Premier contact', desc: 'Transformer la curiosité en échange' },
  { icon: RefreshCw, name: 'Relation durable', desc: 'Créer la confiance qui fait revenir' },
  { icon: Phone, name: 'Recommandation', desc: 'Vos clients deviennent ambassadeurs' },
]

function ConnectorLine() {
  const pathRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    const path = pathRef.current
    if (!path) return
    const length = path.getTotalLength()
    path.style.strokeDasharray = `${length}`
    path.style.strokeDashoffset = `${length}`

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          path.style.transition = 'stroke-dashoffset 1.5s ease-in-out'
          path.style.strokeDashoffset = '0'
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(path)
    return () => observer.disconnect()
  }, [])

  return (
    <svg
      className="pointer-events-none absolute left-0 top-0 hidden h-full w-full md:block"
      preserveAspectRatio="none"
      viewBox="0 0 1000 100"
      fill="none"
    >
      <path
        ref={pathRef}
        d="M100,50 C200,50 200,50 300,50 C400,50 400,50 500,50 C600,50 600,50 700,50 C800,50 800,50 900,50"
        stroke="var(--brand)"
        strokeWidth="2"
        strokeOpacity="0.15"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function MethodCycle() {
  return (
    <section className="bg-cream-bg px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto max-w-5xl">

        <ScrollReveal className="mb-12 text-center">
          <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.15em] text-brand">
            Ma méthode
          </p>
          <h2 className="text-balance font-serif text-[26px] leading-tight tracking-[-1px] text-ink md:text-[32px]">
            Relier visibilité et relation client.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-[15px] leading-relaxed text-ink-muted">
            Publier davantage ne suffit pas. Une présence efficace capte l&apos;attention, instaure
            la confiance et donne envie de revenir. C&apos;est pourquoi j&apos;associe community
            management et relation client, afin de penser l&apos;ensemble de l&apos;expérience,
            du premier regard jusqu&apos;à la recommandation.
          </p>
        </ScrollReveal>

        <div className="relative">
          <ConnectorLine />
          <div className="relative grid grid-cols-2 gap-6 md:grid-cols-5 md:gap-4">
            {steps.map((step, i) => {
              const Icon = step.icon
              return (
                <ScrollReveal
                  key={step.name}
                  delay={i * 120}
                  className="flex flex-col items-center gap-3 text-center"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand shadow-lg shadow-brand/15 transition-transform duration-300 hover:scale-110">
                    <Icon className="h-6 w-6 text-cream" strokeWidth={1.6} />
                  </div>
                  <div>
                    <span className="block text-[14px] font-medium text-ink">
                      {step.name}
                    </span>
                    <span className="mt-1 block text-[12px] leading-snug text-ink-muted">
                      {step.desc}
                    </span>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}
