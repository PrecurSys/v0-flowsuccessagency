import type { Metadata } from "next"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { CreativesGallery } from "@/components/creatives-gallery"

export const metadata: Metadata = {
  title: "Réalisations & créatives — Marion",
  description:
    "Exemples de créatives publicitaires et de contenus réalisés pour des commerces et indépendants : coffee shops, salons de beauté, boutiques de mode, mandataires immobiliers.",
}

export default function RealisationsPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteNav />
      <header className="px-6 pt-16 pb-4 md:px-12">
        <div className="mx-auto max-w-6xl">
          <h1 className="max-w-2xl text-balance font-serif text-4xl leading-tight text-ink md:text-5xl">
            Mes réalisations
          </h1>
          <p className="mt-4 max-w-xl text-pretty text-[15px] leading-relaxed text-ink-muted">
            Un aperçu de mon univers créatif. Chaque visuel raconte une marque, attire le bon client
            et donne envie de passer à l’action.
          </p>
        </div>
      </header>
      <CreativesGallery withCta />
      <SiteFooter />
    </main>
  )
}
