import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { OffersSection } from "@/components/offers-section"
import { CtaSection } from "@/components/cta-section"
import { TargetProfiles } from "@/components/target-profiles"
import { ProblemSolutionBlock } from "@/components/problem-solution"
import { DeliverablesSection } from "@/components/deliverables"
import { PricingSummaryBlock } from "@/components/pricing-summary"
import { data } from "@/lib/offers-data"

export const metadata: Metadata = {
  title: "Offres Commerces de proximité — Flow Success Agency",
  description:
    "Community management et relation client pour les commerces indépendants. Visibilité locale, fidélisation, recommandation.",
  alternates: {
    canonical: "https://flow-success-agency.fr/offres/commerces-de-proximite",
  },
}

export default function CommercesPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteNav />

      <section className="mx-auto max-w-5xl px-6 pb-10 pt-16 md:px-12 md:pt-20">
        <Link
          href="/offres"
          className="mb-6 inline-flex items-center gap-1.5 text-[13px] text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Toutes les offres
        </Link>
        <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.15em] text-brand">
          Commerces de proximité
        </p>
        <h1 className="max-w-xl text-balance font-serif text-3xl leading-tight text-ink md:text-[38px]">
          Visible dans votre quartier, choisi par vos clients.
        </h1>
        <p className="mt-4 max-w-xl text-pretty text-[15px] leading-relaxed text-ink-muted">
          Des accompagnements pour les indépendants qui veulent structurer leur visibilité, mieux communiquer et
          renforcer leur relation client.
        </p>
      </section>

      <TargetProfiles profiles={data.local.targetProfiles} />

      <ProblemSolutionBlock data={data.local.problemSolution} />

      <OffersSection fixedSector="local" />

      <DeliverablesSection deliverables={data.local.deliverables} />

      <PricingSummaryBlock data={data.local.pricingSummary} />

      <CtaSection />

      <SiteFooter />
    </main>
  )
}
