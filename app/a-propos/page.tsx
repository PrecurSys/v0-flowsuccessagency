import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Heart, MessageCircle, Sparkles } from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'À propos — Marion · Community management & relation client',
  description:
    "Marion, community manager et spécialiste de la relation client à Montpellier. Découvrez son approche pour aider les indépendants à grandir.",
}

const values = [
  {
    icon: Heart,
    title: 'Proximité',
    text: 'Je travaille avec un nombre limité de clients pour rester disponible et impliquée dans chaque projet.',
  },
  {
    icon: Sparkles,
    title: 'Sur-mesure',
    text: 'Pas de recette toute faite : votre stratégie est construite autour de votre activité et de vos clients.',
  },
  {
    icon: MessageCircle,
    title: 'Transparence',
    text: 'Des objectifs clairs, des bilans réguliers et des conseils honnêtes, même quand ils ne vont pas dans mon sens.',
  },
]

export default function AProposPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteNav />

      {/* Intro */}
      <section className="mx-auto max-w-5xl px-6 pb-12 pt-16 md:px-12 md:pt-24">
        <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.15em] text-brand">À propos</p>
        <div className="grid items-center gap-10 md:grid-cols-[1fr_1.3fr]">
          <div className="flex flex-col items-center gap-4 rounded-3xl border border-line bg-cream-bg/60 px-8 py-12 text-center">
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-brand font-serif text-5xl text-cream">
              M
            </div>
            <p className="font-serif text-2xl text-ink">Marion</p>
            <p className="text-[13px] text-ink-muted">
              Community management &amp; relation client
              <br />
              Montpellier &amp; alentours
            </p>
          </div>
          <div>
            <h1 className="text-balance font-serif text-3xl leading-tight text-ink md:text-[38px]">
              Aider les indépendants à se faire voir, et surtout à fidéliser.
            </h1>
            <p className="mt-5 text-pretty text-[15px] leading-relaxed text-ink-muted">
              Derrière chaque commerce, chaque salon, chaque agence, il y a une personne passionnée par son métier — mais
              qui n&apos;a pas le temps de gérer en plus sa communication. C&apos;est là que j&apos;interviens.
            </p>
            <p className="mt-4 text-pretty text-[15px] leading-relaxed text-ink-muted">
              J&apos;accompagne les professionnels indépendants pour transformer leur présence en ligne en véritable
              moteur de croissance : attirer de nouveaux clients grâce au community management, puis les fidéliser et les
              transformer en ambassadeurs grâce à une relation client attentive et personnalisée.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto h-px max-w-5xl bg-line" />

      {/* Mon histoire */}
      <section className="mx-auto max-w-3xl px-6 py-14 md:px-12">
        <h2 className="font-serif text-2xl text-ink md:text-[28px]">Mon parcours</h2>
        <div className="mt-5 flex flex-col gap-4 text-pretty text-[15px] leading-relaxed text-ink-muted">
          <p>
            Passionnée par les réseaux sociaux et la relation humaine, j&apos;ai construit mon approche autour
            d&apos;une conviction simple : la visibilité ne suffit pas. Ce qui compte vraiment, c&apos;est de créer un
            lien durable entre une entreprise et ses clients.
          </p>
          <p>
            Au fil de mes collaborations avec des coffee shops, des salons de beauté, des boutiques de mode et des
            mandataires immobiliers, j&apos;ai affiné une méthode complète qui relie le community management à la
            relation client — pour que chaque euro investi en visibilité se transforme en clients qui reviennent et qui
            recommandent.
          </p>
          <p className="italic text-ink">
            « Mon objectif n&apos;est pas de vous faire poster plus, mais de vous faire grandir mieux. »
          </p>
        </div>
      </section>

      {/* Valeurs */}
      <section className="bg-cream-bg px-6 py-14 md:px-12">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-8 text-center font-serif text-2xl text-ink md:text-[28px]">Ce qui me guide</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {values.map((v) => {
              const Icon = v.icon
              return (
                <div key={v.title} className="rounded-3xl border border-line bg-background p-7">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-brand/10">
                    <Icon className="h-5 w-5 text-brand" strokeWidth={1.8} />
                  </div>
                  <h3 className="mb-2 text-base font-medium text-ink">{v.title}</h3>
                  <p className="text-[14px] leading-relaxed text-ink-muted">{v.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand px-6 py-16 text-center md:px-12">
        <h2 className="mx-auto max-w-xl text-balance font-serif text-2xl text-cream md:text-3xl">
          Envie d&apos;en discuter autour d&apos;un café ?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-pretty text-[15px] leading-relaxed text-gold">
          Le premier rendez-vous d&apos;1 heure est offert, sans engagement.
        </p>
        <Link
          href="/rendez-vous"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-cream px-8 py-3.5 text-[15px] font-medium text-brand transition-opacity hover:opacity-90"
        >
          Prendre rendez-vous <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <SiteFooter />
    </main>
  )
}
