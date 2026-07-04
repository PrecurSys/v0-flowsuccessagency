import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function MarionIntro() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-10 md:px-12 md:py-12">
      <div className="grid items-stretch gap-4 md:grid-cols-2">
        <div className="flex h-full flex-col rounded-3xl border border-line bg-cream-bg/60 p-7 md:p-9">
          <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.15em] text-brand">
            Qui vous accompagne
          </p>
          <p className="font-serif text-xl leading-snug text-ink md:text-2xl">
            Je suis Marion, fondatrice de Flow Success Agency.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
            J&apos;accompagne les indépendants à être visibles, à créer du lien avec leurs clients et à rester dans
            leur esprit, même entre deux visites.
          </p>
          <p className="mt-3 text-[13px] text-ink-muted">
            Présentiel dans le Sud de la France et en région lyonnaise · Visio partout en France
          </p>
        </div>

        <div className="flex h-full flex-col rounded-3xl border border-line bg-cream-bg/60 p-7 md:p-9">
          <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.15em] text-brand">
            Mon approche
          </p>
          <p className="font-serif text-xl leading-snug text-ink md:text-2xl">
            Publier plus ne suffit pas.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
            Je vous aide à construire une présence qui donne envie de vous choisir, de revenir vers vous et de parler
            de vous. Visibilité et relation client, pensées ensemble.
          </p>
          <Link
            href="/a-propos"
            className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-brand transition-opacity hover:opacity-80"
          >
            Découvrir mon approche <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
