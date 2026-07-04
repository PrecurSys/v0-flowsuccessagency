'use client'

import { MessageSquare, Star } from 'lucide-react'
import { ScrollReveal } from '@/components/scroll-reveal'

export function Testimonials() {
  return (
    <section className="bg-cream-bg px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal className="mb-10 text-center">
          <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.15em] text-ink-muted">
            Ils témoignent
          </p>
          <h2 className="text-balance font-serif text-[26px] leading-tight tracking-[-1px] text-ink md:text-[32px]">
            Ce que disent mes clients.
          </h2>
        </ScrollReveal>

        <ScrollReveal>
          <div className="mx-auto max-w-md rounded-3xl border border-line bg-background p-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand/10">
              <MessageSquare className="h-6 w-6 text-brand" strokeWidth={1.6} />
            </div>
            <div className="mb-3 flex justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-brand/20 text-brand/20" />
              ))}
            </div>
            <p className="text-pretty text-[15px] leading-relaxed text-ink-muted">
              Les premiers retours clients arriveront bientôt ici.
            </p>
            <p className="mt-4 text-[12px] text-ink-muted/60">
              Vous êtes client(e)&nbsp;? Partagez votre expérience.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
