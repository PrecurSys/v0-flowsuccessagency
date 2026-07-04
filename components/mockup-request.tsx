"use client"

import Link from "next/link"
import { ArrowRight, Clock, Gift, Sparkles } from "lucide-react"

const perks = [
  "Un audit honnête de votre présence actuelle",
  "Une stratégie sur mesure pour votre secteur",
  "Des pistes concrètes, sans jargon",
]

export function MockupRequest() {
  return (
    <section id="contact-cta" className="bg-brand-deep px-6 py-12 text-cream md:px-12">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
        <div>
          <p className="mb-3 flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.18em] text-cream/60">
            <Sparkles className="h-3.5 w-3.5" />
            Sans engagement
          </p>
          <h2 className="text-pretty font-serif text-3xl leading-tight md:text-4xl">
            1 heure pour faire le point — offerte.
          </h2>
          <p className="mt-4 max-w-md text-pretty text-[15px] leading-relaxed text-cream/80">
            Pas de discours commercial, pas de format rigide. On parle de vous, de votre activité,
            et je vous donne des pistes concrètes. Que vous signiez ou non.
          </p>
          <ul className="mt-6 flex flex-col gap-2.5">
            {perks.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[14px] text-cream/90">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-cream p-8 text-ink">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-brand/10">
            <Clock className="h-6 w-6 text-brand" strokeWidth={1.6} />
          </div>
          <p className="font-serif text-2xl leading-snug text-ink">
            Prendre rendez-vous
            <br />
            <span className="text-brand">— 1h offerte</span>
          </p>
          <p className="mt-3 text-[14px] leading-relaxed text-ink-muted">
            On se retrouve chez vous ou en visio, selon votre préférence. Je reviens vers vous sous
            48 h pour confirmer le créneau.
          </p>
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-cream-bg px-4 py-3">
            <Gift className="h-4 w-4 shrink-0 text-brand" />
            <span className="text-[13px] text-ink-muted">
              Premier rendez-vous <strong className="text-ink">100% gratuit</strong>, sans
              engagement
            </span>
          </div>
          <Link
            href="/rendez-vous"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-[15px] font-medium text-cream transition-opacity hover:opacity-90"
          >
            Réserver mon créneau <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
