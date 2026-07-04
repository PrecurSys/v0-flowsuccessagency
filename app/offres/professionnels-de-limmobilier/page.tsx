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
  title: "Offres Professionnels de l'immobilier — Flow Success Agency",
  description:
    "Community management et relation client pour les mandataires et agents indépendants. Présence en ligne, confiance, recommandation.",
  alternates: {
    canonical: "https://flow-success-agency.fr/offres/professionnels-de-limmobilier",
  },
}

export default function ImmobilierPage() {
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
          Professionnels de l&apos;immobilier
        </p>
        <h1 className="max-w-xl text-balance font-serif text-3xl leading-tight text-ink md:text-[38px]">
          Une image qui inspire confiance, des clients qui reviennent.
        </h1>
        <p className="mt-4 max-w-xl text-pretty text-[15px] leading-relaxed text-ink-muted">
          Des accompagnements pour les professionnels de l&apos;immobilier qui veulent structurer leur présence en ligne
          et transformer chaque transaction en relation durable.
        </p>
      </section>

      <TargetProfiles profiles={data.realestate.targetProfiles} />

      <ProblemSolutionBlock data={data.realestate.problemSolution} />

      <OffersSection fixedSector="realestate" />

      <DeliverablesSection deliverables={data.realestate.deliverables} />

      <PricingSummaryBlock data={data.realestate.pricingSummary} />

      <CtaSection />

      <SiteFooter />
    </main>
  )
}
