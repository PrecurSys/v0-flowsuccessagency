import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { CtaSection } from '@/components/cta-section'

export const metadata: Metadata = {
  title: "Cas pratique : un mandataire immobilier qui veut inspirer confiance avant le premier appel — Ressources",
  description:
    "Une bonne expérience terrain mais une présence en ligne quasi inexistante. Comment construire une visibilité qui précède la conversation.",
}

export default function CasPratiqueAgentImmobilierPage() {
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
          Un mandataire immobilier qui veut inspirer confiance avant le premier appel
        </h1>

        <div className="mt-10 flex flex-col gap-5 text-[15px] leading-relaxed text-ink-muted">
          <h2 className="font-serif text-xl text-ink">La situation</h2>
          <p>
            Un mandataire indépendant avec plusieurs années d&apos;expérience. Un portefeuille de clients satisfaits,
            des ventes conclues dans les délais, une vraie connaissance de son secteur. Ses clients le recommandent
            à leurs proches — c&apos;est comme ça qu&apos;il travaille principalement.
          </p>
          <p>
            Mais quand quelqu&apos;un cherche son nom en ligne — ce que fait quasi systématiquement un prospect avant
            de rappeler — il trouve peu de choses. Une fiche de réseau pas à jour, un LinkedIn vide, aucune présence
            qui lui ressemble vraiment.
          </p>

          <h2 className="mt-2 font-serif text-xl text-ink">Ce qui bloque</h2>
          <p>
            En immobilier, la confiance précède tout. Un vendeur ou un acheteur ne va pas appeler quelqu&apos;un
            qu&apos;il ne peut pas &ldquo;lire&rdquo; en ligne. Il cherche des preuves que cet agent sait ce qu&apos;il
            fait, qu&apos;il est sérieux, qu&apos;il comprend le marché local.
          </p>
          <p>
            Sans présence en ligne cohérente, même les meilleurs recommandations peuvent ne pas suffire. Le prospect
            hésite. Il compare. Et parfois, il choisit quelqu&apos;un d&apos;autre — pas forcément meilleur, mais plus
            visible.
          </p>
          <p>
            Et après la transaction : aucun suivi structuré. Les clients satisfaits ne reçoivent pas de nouvelles.
            Ils ne pensent plus naturellement à recommander, pas parce qu&apos;ils n&apos;ont pas été satisfaits, mais
            parce que le lien s&apos;est effacé.
          </p>

          <h2 className="mt-2 font-serif text-xl text-ink">Ce qu&apos;on peut faire</h2>

          <div className="flex flex-col gap-3">
            <div className="rounded-2xl border border-line bg-cream-bg/60 p-4">
              <p className="font-medium text-ink">Construire une présence centrée sur l&apos;expertise locale</p>
              <p className="mt-1 text-[13px]">
                Partager des observations sur le marché, des tendances de quartier, des conseils pratiques pour
                vendeurs et acheteurs. Pas pour faire de la pub, mais pour montrer qu&apos;on connaît son secteur et
                qu&apos;on sait de quoi on parle.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-cream-bg/60 p-4">
              <p className="font-medium text-ink">Soigner le profil Google Business</p>
              <p className="mt-1 text-[13px]">
                C&apos;est souvent le premier endroit où un prospect arrive. Un profil à jour, des photos
                professionnelles, des réponses aux avis : ce sont des signaux de sérieux qui décident souvent du
                premier contact.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-cream-bg/60 p-4">
              <p className="font-medium text-ink">Structurer le suivi post-transaction</p>
              <p className="mt-1 text-[13px]">
                Un message quelques semaines après la transaction pour s&apos;assurer que tout se passe bien. Une
                prise de contact légère quelques mois plus tard. Ces petites attentions maintiennent le lien et
                transforment un client satisfait en ambassadeur actif.
              </p>
            </div>
          </div>

          <h2 className="mt-2 font-serif text-xl text-ink">Ce que ça change</h2>
          <p>
            Quand votre présence en ligne raconte votre expertise et votre façon de travailler, le prospect qui vous
            cherche ne repart pas les mains vides. Il a déjà une impression. Il arrive au premier appel avec un a
            priori positif. Et les clients que vous avez bien accompagnés continuent à parler de vous — parce que
            vous restez présent, même à distance.
          </p>
        </div>
      </article>

      <CtaSection />

      <SiteFooter />
    </main>
  )
}
