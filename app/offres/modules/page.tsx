import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, MessageSquare, Mail, Gift, Sparkles } from "lucide-react"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { CtaSection } from "@/components/cta-section"

export const metadata: Metadata = {
  title: "Modules additionnels — Flow Success Agency",
  description:
    "Campagne SMS, newsletter, petites attentions client, intervention ponctuelle — des services à ajouter selon vos besoins.",
  alternates: { canonical: "https://flow-success-agency.fr/offres/modules" },
}

const modules = [
  {
    icon: MessageSquare,
    label: "Campagne SMS",
    detail: "Informez, remerciez ou reprenez contact avec vos clients au bon moment.",
    price: "sur devis",
  },
  {
    icon: Mail,
    label: "Newsletter",
    detail: "Gardez le lien avec vos clients entre deux visites.",
    price: "sur devis",
  },
  {
    icon: Gift,
    label: "Petites attentions client",
    detail: "Des gestes qui marquent vos clients après un achat, une visite ou une vente.",
    price: "sur devis",
  },
  {
    icon: Sparkles,
    label: "Intervention ponctuelle",
    detail: "Événement, inauguration, accompagnement stratégique ou besoin spécifique : je m'adapte à vos besoins.",
    price: "À partir de 150€",
  },
]

export default function ModulesPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteNav />

      <section className="mx-auto max-w-5xl px-6 pb-2 pt-10 md:px-12 md:pt-14">
        <Link
          href="/offres"
          className="mb-6 inline-flex items-center gap-1.5 text-[13px] text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Toutes les offres
        </Link>
        <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.15em] text-brand">
          Modules additionnels
        </p>
        <h1 className="max-w-xl text-balance font-serif text-3xl leading-tight text-ink md:text-[38px]">
          Des services ponctuels, à la demande.
        </h1>
        <p className="mt-4 max-w-xl text-pretty text-[15px] leading-relaxed text-ink-muted">
          En complément de votre offre principale, selon vos besoins. On en parle lors de votre
          rendez-vous.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-10 md:px-12">
        <div className="grid gap-5 sm:grid-cols-2">
          {modules.map((mod) => {
            const Icon = mod.icon
            return (
              <div
                key={mod.label}
                className="group flex items-start gap-5 rounded-3xl border border-line bg-cream-bg p-7 transition-colors hover:border-brand/30"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand/10">
                  <Icon className="h-5 w-5 text-brand" strokeWidth={1.7} />
                </div>
                <div className="pt-0.5">
                  <p className="font-serif text-[17px] text-ink">{mod.label}</p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink-muted">{mod.detail}</p>
                  <p className="mt-3 text-[12px] font-medium uppercase tracking-[0.1em] text-brand">
                    {mod.price}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

      </section>

      <CtaSection />

      <SiteFooter />
    </main>
  )
}
