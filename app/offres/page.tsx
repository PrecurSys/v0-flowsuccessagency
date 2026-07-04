import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Eye, Heart, Sparkles } from "lucide-react"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { OffersTabs } from "@/components/offers-tabs"

export const metadata: Metadata = {
  title: "Offres — Flow Success Agency",
  description:
    "Accompagnements en community management et relation client pour les indépendants. Visibilité Instagram, suivi client, fidélisation.",
  alternates: { canonical: "https://flow-success-agency.fr/offres" },
}

export default function OffresPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteNav />

      <section className="mx-auto max-w-5xl px-6 pb-10 pt-16 md:px-12 md:pt-20">
        <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.15em] text-brand">
          Les offres
        </p>
        <h1 className="max-w-2xl text-balance font-serif text-3xl leading-tight text-ink md:text-[38px]">
          Des accompagnements pensés pour les indépendants.
        </h1>
        <p className="mt-4 max-w-lg text-pretty text-[15px] leading-relaxed text-ink-muted">
          Que vous ayez besoin de mieux communiquer, de fidéliser davantage ou de clarifier votre présence en ligne,
          les offres s&apos;adaptent à votre activité.
        </p>
      </section>

      <OffersTabs />

      <section className="mx-auto max-w-5xl px-6 py-16 md:px-12 md:py-20">
        <Link
          href="/offres/modules"
          className="group flex items-start gap-5 rounded-3xl border border-line bg-cream-bg p-8 transition-colors hover:border-brand/30"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand/10">
            <Sparkles className="h-5 w-5 text-brand" strokeWidth={1.8} />
          </div>
          <div className="flex-1">
            <p className="font-serif text-xl leading-snug text-ink">Modules additionnels</p>
            <p className="mt-2 text-[13px] leading-relaxed text-ink-muted">
              Campagne SMS, newsletter, petites attentions client, intervention ponctuelle. Des services à ajouter selon vos besoins du moment.
            </p>
            <p className="mt-3 text-[12px] font-medium uppercase tracking-[0.08em] text-ink-muted">
              Sur devis
            </p>
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-[13px] font-medium text-brand">
            Voir <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </div>
        </Link>
      </section>

      <SiteFooter />
    </main>
  )
}
