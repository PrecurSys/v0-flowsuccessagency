import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function AboutTeaser() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-10 md:px-12 md:py-14">
      <div className="grid items-center gap-10 md:grid-cols-[0.85fr_1.15fr]">
        <div className="overflow-hidden rounded-3xl border border-line">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/marion-portrait.jpg"
            alt="Marion Junique — Flow Success Agency"
            className="aspect-[3/4] w-full object-cover"
          />
        </div>

        <div>
          <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.15em] text-brand">
            À propos
          </p>
          <h2 className="text-balance font-serif text-2xl leading-tight text-ink md:text-[30px]">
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
            className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-brand transition-opacity hover:opacity-80"
          >
            En savoir plus <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
