import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="bg-background px-6 py-10 md:px-12 md:py-14">
      <div className="mx-auto max-w-5xl">
        <div className="grid items-stretch gap-5 md:grid-cols-2">

          {/* Carte gauche — hook */}
          <div className="flex flex-col rounded-3xl bg-brand p-8 md:p-10">
            <h1 className="text-balance font-serif text-[28px] leading-tight text-cream md:text-[32px]">
              La visibilité attire. La fidélité fait vivre un business.
            </h1>
            <p className="mt-4 flex-1 text-pretty text-[15px] leading-relaxed text-cream/80">
              Vous tenez un commerce de proximité ou vous êtes professionnel de
              l&apos;immobilier&nbsp;? Je vous aide à être visible, à faire revenir vos clients
              et à en faire vos meilleurs ambassadeurs.
            </p>
            <div className="mt-8">
              <Link
                href="/offres"
                className="inline-flex items-center gap-2 rounded-full bg-cream px-7 py-3 text-[14px] font-medium text-brand transition-opacity hover:opacity-90"
              >
                Voir les offres <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Carte droite — présentation */}
          <div className="flex flex-col rounded-3xl border border-line bg-cream-bg p-8 md:p-10">
            <h2 className="font-serif text-[24px] leading-snug text-ink md:text-[26px]">
              Derrière Flow Success Agency
            </h2>
            <p className="mt-4 flex-1 text-pretty text-[15px] leading-relaxed text-ink-muted">
              Je suis Marion. Je vous accompagne dans votre communication et votre relation client
              avec une approche concrète, adaptée à votre activité, à vos besoins et à vos clients.
            </p>
            <Link
              href="/a-propos"
              className="mt-6 inline-flex w-fit items-center gap-1.5 text-[13px] font-medium text-ink-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
            >
              En savoir plus <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  )
}
