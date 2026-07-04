import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Eye, Heart, Sparkles } from "lucide-react"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = {
  title: "Offres — Flow Success Agency",
  description:
    "Accompagnements en community management et relation client pour les indépendants. Visibilité Instagram, suivi client, fidélisation.",
  alternates: { canonical: "https://flow-success-agency.fr/offres" },
}

const cards = [
  {
    href: "/offres/commerces-de-proximite",
    icon: Eye,
    label: "Commerces de proximité",
    description:
      "Coffee shops, salons, boutiques, restaurants. Pour construire une présence locale qui donne envie de venir, de revenir et d'en parler.",
    priceFrom: "À partir de 290€/mois",
    color: "bg-brand",
    textColor: "text-cream",
    subColor: "text-cream/75",
    priceColor: "text-cream/50",
    iconBg: "bg-white/15",
    iconColor: "text-cream",
  },
  {
    href: "/offres/professionnels-de-limmobilier",
    icon: Heart,
    label: "Professionnels de l'immobilier",
    description:
      "Mandataires, agents, conseillers indépendants. Pour inspirer confiance en ligne et transformer chaque transaction en relation durable.",
    priceFrom: "À partir de 390€/mois",
    color: "bg-brand-deep",
    textColor: "text-cream",
    subColor: "text-cream/75",
    priceColor: "text-cream/50",
    iconBg: "bg-white/15",
    iconColor: "text-cream",
  },
  {
    href: "/offres/modules",
    icon: Sparkles,
    label: "Modules additionnels",
    description:
      "Campagne SMS, newsletter, petites attentions client, intervention ponctuelle. Des services à ajouter selon vos besoins du moment.",
    priceFrom: "Sur devis",
    color: "bg-cream-bg border border-line",
    textColor: "text-ink",
    subColor: "text-ink-muted",
    priceColor: "text-ink-muted",
    iconBg: "bg-brand/10",
    iconColor: "text-brand",
  },
]

export default function OffresPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteNav />

      <section className="mx-auto max-w-5xl px-6 pb-8 pt-10 md:px-12 md:pt-14">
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

      <section className="mx-auto max-w-5xl px-6 pb-20 pt-4 md:px-12">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <Link
                key={card.href}
                href={card.href}
                className={`group flex flex-col rounded-3xl p-8 transition-opacity hover:opacity-90 ${card.color}`}
              >
                <div className={`mb-5 flex h-11 w-11 items-center justify-center rounded-full ${card.iconBg}`}>
                  <Icon className={`h-5 w-5 ${card.iconColor}`} strokeWidth={1.8} />
                </div>
                <p className={`font-serif text-xl leading-snug ${card.textColor}`}>
                  {card.label}
                </p>
                <p className={`mt-3 flex-1 text-[13px] leading-relaxed ${card.subColor}`}>
                  {card.description}
                </p>
                <p className={`mt-4 text-[12px] font-medium uppercase tracking-[0.08em] ${card.priceColor}`}>
                  {card.priceFrom}
                </p>
                <div className={`mt-4 flex items-center gap-1.5 text-[13px] font-medium ${card.textColor}`}>
                  Voir les offres{" "}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
