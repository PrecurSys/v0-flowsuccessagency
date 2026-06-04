import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'

export function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-16 pt-16 md:px-12 md:pt-24">
      <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-brand">
          Community management · Relation client
        </p>
        <span className="inline-flex items-center gap-1 text-[11px] text-ink-muted">
          <MapPin className="h-3 w-3" /> Montpellier &amp; alentours
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-line bg-cream-bg/60 p-7 transition-colors hover:border-brand md:p-9">
          <h1 className="text-balance font-serif text-3xl leading-tight text-ink md:text-[34px]">
            Votre activité, vue et choisie.
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
            Accompagnement community management et relation client pour les professionnels indépendants qui veulent
            grandir.
          </p>
        </div>

        <div className="rounded-3xl border border-line bg-cream-bg/60 p-7 transition-colors hover:border-brand md:p-9">
          <h2 className="text-balance font-serif text-3xl leading-tight text-ink md:text-[34px]">
            Attirez. Fidélisez. Recommencez.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
            Deux expertises complémentaires pour transformer votre présence en ligne en véritable moteur de croissance.
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Link
          href="/rendez-vous"
          className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 text-[15px] font-medium text-cream transition-opacity hover:opacity-90"
        >
          Prendre rendez-vous <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="#offres"
          className="text-[14px] font-medium text-ink underline-offset-4 transition-colors hover:text-brand hover:underline"
        >
          Découvrir les offres
        </Link>
      </div>
    </section>
  )
}
