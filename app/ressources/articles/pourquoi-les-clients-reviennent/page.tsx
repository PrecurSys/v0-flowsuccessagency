import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { CtaSection } from '@/components/cta-section'

export const metadata: Metadata = {
  title: "Pourquoi un client retourne toujours dans les mêmes endroits — Ressources",
  description:
    "Ce n'est pas une question de tarif. C'est une question de lien. Comprendre ce qui fait revenir un client pour mieux cultiver la fidélité.",
}

export default function ArticlePage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteNav />

      <article className="mx-auto max-w-3xl px-6 pb-16 pt-10 md:px-12 md:pt-14">
        <Link
          href="/ressources"
          className="mb-8 inline-flex items-center gap-1.5 text-[13px] text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Toutes les ressources
        </Link>

        <span className="mb-4 inline-block rounded-full bg-ink/5 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-ink-muted">
          Article
        </span>

        <h1 className="text-balance font-serif text-3xl leading-tight text-ink md:text-[38px]">
          Pourquoi un client retourne toujours dans les mêmes endroits
        </h1>

        <div className="mt-10 flex flex-col gap-5 text-[15px] leading-relaxed text-ink-muted">
          <p>
            C&apos;est une question que peu de commerçants se posent vraiment : pourquoi est-ce qu&apos;on retourne dans
            les mêmes cafés, les mêmes salons, les mêmes boutiques — parfois pendant des années — alors
            qu&apos;on ne connaît même pas tous les concurrents de la ville ?
          </p>

          <p>
            Ce n&apos;est pas une question de tarif. Ce n&apos;est pas toujours une question de qualité non plus.
          </p>

          <h2 className="mt-2 font-serif text-xl text-ink">C&apos;est une question de lien.</h2>

          <p>
            Le client qui revient, c&apos;est un client qui a eu l&apos;impression d&apos;être vu. Reconnu. Accueilli
            comme si son retour était naturel. Il a ressenti quelque chose qui dépasse le produit ou la prestation :
            une cohérence, une chaleur, une identité claire.
          </p>

          <p>
            Ce lien ne se crée pas automatiquement. Il se construit à travers des petites choses. La façon dont on
            l&apos;accueille. La régularité d&apos;une présence en ligne qui lui rappelle qu&apos;on existe. Un message
            après sa visite. Une attention qu&apos;il n&apos;attendait pas.
          </p>

          <h2 className="mt-2 font-serif text-xl text-ink">La fidélité, ça se cultive.</h2>

          <p>
            La bonne nouvelle, c&apos;est que ce lien se cultive. Il ne demande pas des budgets énormes. Il demande de
            la cohérence et de l&apos;attention. Et souvent, les indépendants l&apos;ont naturellement — ils manquent
            simplement d&apos;outils pour le rendre visible et le prolonger au-delà de la visite.
          </p>

          <p>
            C&apos;est souvent là que je commence quand j&apos;accompagne un indépendant : comprendre ce qui fait
            déjà revenir ses clients, et trouver comment rendre ce lien encore plus solide — et plus présent, même
            entre deux visites.
          </p>

          <div className="mt-4 rounded-2xl border border-brand/20 bg-brand/[0.04] p-5">
            <p className="font-serif text-[15px] italic text-ink">
              &ldquo;Mon objectif n&apos;est pas de vous faire poster plus. C&apos;est de vous aider à être choisi,
              recommandé et mémorisé.&rdquo;
            </p>
            <p className="mt-2 text-[13px] text-ink-muted">Marion, Flow Success Agency</p>
          </div>
        </div>
      </article>

      <CtaSection />

      <SiteFooter />
    </main>
  )
}
