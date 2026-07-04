import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { CtaSection } from '@/components/cta-section'

export const metadata: Metadata = {
  title: "Cas pratique : un coffee shop qui publie mais ne crée pas de lien — Ressources",
  description:
    "Un beau compte Instagram, des publications régulières, et pourtant peu d'interactions. Ce qui bloque souvent — et comment y remédier.",
}

export default function CasPratiqueCoffeeShopPage() {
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

        <span className="mb-4 inline-block rounded-full bg-brand/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-brand">
          Cas pratique
        </span>

        <p className="mb-3 text-[12px] italic text-ink-muted">
          Ce cas pratique est fictif. Il ne correspond à aucun client réel, mais s&apos;inspire de problématiques
          fréquentes rencontrées par les indépendants dans ce secteur.
        </p>

        <h1 className="text-balance font-serif text-3xl leading-tight text-ink md:text-[38px]">
          Un coffee shop qui publie régulièrement, mais qui ne crée pas vraiment de lien
        </h1>

        <div className="mt-10 flex flex-col gap-5 text-[15px] leading-relaxed text-ink-muted">
          <h2 className="font-serif text-xl text-ink">La situation</h2>
          <p>
            Un coffee shop en centre-ville. Une salle chaleureuse, une carte travaillée, une communauté locale
            fidèle. Le propriétaire publie sur Instagram trois fois par semaine — des photos soignées, bien cadrées,
            bien éclairées. Le compte a plusieurs centaines d&apos;abonnés.
          </p>
          <p>
            Et pourtant : peu de commentaires. Peu d&apos;interactions. Des nouveaux clients qui ne viennent pas
            vraiment de là. Une impression que les réseaux &ldquo;ne servent pas à grand-chose&rdquo;.
          </p>

          <h2 className="mt-2 font-serif text-xl text-ink">Ce qui bloque</h2>
          <p>
            Le problème n&apos;est pas la fréquence. C&apos;est le contenu. Les publications montrent les produits —
            des lattés, des gâteaux, des comptoirs — mais pas les gens. Pas l&apos;ambiance. Pas ce qui rend cet
            endroit différent d&apos;un autre.
          </p>
          <p>
            Les abonnés voient de belles photos. Mais ils ne ressentent rien. Ils ne s&apos;identifient pas. Ils
            n&apos;ont pas de raison de commenter, de partager, ni de venir spécifiquement ici plutôt qu&apos;ailleurs.
          </p>
          <p>
            Et côté relation client : aucun suivi après la visite. Pas de message pour remercier ceux qui ont
            laissé un avis. Pas de petite attention pour les habitués. Le lien s&apos;arrête à la sortie du café.
          </p>

          <h2 className="mt-2 font-serif text-xl text-ink">Ce qu&apos;on peut faire</h2>

          <div className="flex flex-col gap-3">
            <div className="rounded-2xl border border-line bg-cream-bg/60 p-4">
              <p className="font-medium text-ink">Incarner le contenu</p>
              <p className="mt-1 text-[13px]">
                Montrer les personnes derrière le comptoir. Raconter une anecdote de la semaine. Partager ce qui
                s&apos;est passé un matin particulier. Le contenu qui touche, c&apos;est celui qui ressemble à
                quelqu&apos;un — pas à un catalogue.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-cream-bg/60 p-4">
              <p className="font-medium text-ink">Intégrer les clients dans le récit</p>
              <p className="mt-1 text-[13px]">
                Republier ce que les clients partagent eux-mêmes. Poser des questions en story. Créer des formats
                qui donnent envie de répondre, pas juste de liker silencieusement.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-cream-bg/60 p-4">
              <p className="font-medium text-ink">Structurer un suivi client simple</p>
              <p className="mt-1 text-[13px]">
                Répondre systématiquement aux avis Google. Remercier les clients qui laissent des commentaires.
                Mettre en place une petite attention pour les habitués — une reconnaissance simple qui donne envie
                de revenir et d&apos;en parler.
              </p>
            </div>
          </div>

          <h2 className="mt-2 font-serif text-xl text-ink">Ce que ça change</h2>
          <p>
            Ce n&apos;est pas une question de publier plus. C&apos;est une question de publier différemment — et de
            prolonger la relation au-delà de la visite. Quand le contenu ressemble à l&apos;endroit, et quand les
            clients se sentent reconnus, le lien se crée naturellement. Et c&apos;est ce lien qui fait revenir.
          </p>
        </div>
      </article>

      <CtaSection />

      <SiteFooter />
    </main>
  )
}
