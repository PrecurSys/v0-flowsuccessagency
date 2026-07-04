'use client'

import { useEffect, useRef, useState } from 'react'
import { ScrollReveal } from '@/components/scroll-reveal'

function AnimatedCounter({ end, suffix = '', duration = 2000 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const start = performance.now()
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.round(eased * end))
            if (progress < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        }
      },
      { threshold: 0.5 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [end, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

const stats = [
  { end: 12, suffix: '+', label: 'Clients accompagnés' },
  { end: 98, suffix: '%', label: 'Satisfaction client' },
  { end: 340, suffix: '%', label: 'Reach moyen généré' },
  { end: 2, suffix: '', label: 'Villes couvertes' },
]

export function SocialProof() {
  return (
    <section className="bg-brand-deep px-6 py-14 md:px-12 md:py-16">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 md:grid-cols-4">
        {stats.map((stat, i) => (
          <ScrollReveal key={stat.label} delay={i * 100} className="text-center">
            <p className="font-serif text-[36px] font-normal tracking-[-1px] text-cream md:text-[44px]">
              <AnimatedCounter end={stat.end} suffix={stat.suffix} />
            </p>
            <p className="mt-1 text-[13px] text-cream/70">{stat.label}</p>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
