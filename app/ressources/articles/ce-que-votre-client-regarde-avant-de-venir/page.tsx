import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { CtaSection } from '@/components/cta-section'

export const metadata: Metadata = {
  title: "Ce que vos clients regardent avant même de pousser votre porte — Ressources",
  description:
    "Avant de venir chez vous, vos clients vous cherchent. Instagram, Google, avis — votre présence en ligne est le premier moment de décision.",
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
          Ce que vos clients regardent avant même de pousser votre porte
        </h1>

        <div className="mt-10 flex flex-col gap-5 text-[15px] leading-relaxed text-ink-muted">
          <p>
            Avant de venir chez vous pour la première fois, vos clients font quelque chose que vous ne voyez pas : ils
            vous cherchent. Sur Instagram. Sur Google. Ils lisent les avis. Ils regardent votre dernière publication.
            Ils essaient de comprendre ce qu&apos;on ressent en venant chez vous — avant même d&apos;y mettre les pieds.
          </p>

          <p>
            Ce moment-là, c&apos;est le premier moment de décision. Et beaucoup d&apos;indépendants ne savent pas à
            quel point il compte.
          </p>

          <h2 className="mt-2 font-serif text-xl text-ink">Ce qu&apos;ils regardent vraiment</h2>

          <p>
            Ce n&apos;est pas votre site internet — la plupart du temps, ils n&apos;arrivent pas jusque-là. Ce sont vos
            photos Google, la date de votre dernière publication Instagram, le ton de vos réponses aux avis. Ils
            cherchent des signaux : est-ce que cet endroit est vivant ? Est-ce qu&apos;on y est bien accueilli ?
            Est-ce que ça correspond à ce que je cherche ?
          </p>

          <p>
            Un compte qui n&apos;a pas publié depuis trois mois, ça n&apos;inspire pas confiance. Même si votre
            commerce est ouvert tous les jours et que vous faites un travail remarquable.
          </p>

          <h2 className="mt-2 font-serif text-xl text-ink">La présence en ligne comme extension de l&apos;accueil</h2>

          <p>
            Ce que j&apos;observe chez les indépendants qui attirent naturellement de nouveaux clients, c&apos;est
            que leur présence en ligne ressemble à leur façon d&apos;accueillir en vrai. Elle est régulière. Elle
            montre ce qui se passe, l&apos;ambiance, les gens. Elle donne envie de venir.
          </p>

          <p>
            Ce n&apos;est pas une question de perfection graphique. C&apos;est une question de cohérence et de
            régularité. Un contenu simple, authentique et régulier vaut infiniment mieux qu&apos;une publication
            parfaite tous les deux mois.
          </p>

          <h2 className="mt-2 font-serif text-xl text-ink">Ce que ça change concrètement</h2>

          <p>
            Quand votre présence en ligne est soignée et régulière, le client qui vient pour la première fois arrive
            déjà en confiance. Il a l&apos;impression de vous connaître un peu. Il est moins hésitant. Et souvent,
            il revient.
          </p>

          <p>
            C&apos;est pour ça que le community management, bien fait, ce n&apos;est pas juste une question de
            visibilité. C&apos;est le début de la relation client.
          </p>

          <div className="mt-4 rounded-2xl border border-brand/20 bg-brand/[0.04] p-5">
            <p className="font-serif text-[15px] italic text-ink">
              &ldquo;Je pars toujours de ce que vous faites déjà bien en vrai, et je travaille à le rendre
              visible en ligne — de façon régulière et cohérente avec votre univers.&rdquo;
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
