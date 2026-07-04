import type { Metadata } from 'next'
import { Heart, MessageCircle, Sparkles } from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { CtaSection } from '@/components/cta-section'

export const metadata: Metadata = {
  title: 'À propos — Marion · Community management & relation client',
  description:
    "Marion, community manager et spécialiste de la relation client à Montpellier. Découvrez son approche pour donner de la visibilité aux indépendants et fidéliser leurs clients.",
}

const values = [
  {
    icon: Heart,
    title: 'Proximité',
    text: 'Je travaille avec un nombre limité de clients pour rester disponible et réellement impliquée dans votre projet.',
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
      <section className="mx-auto max-w-5xl px-6 pb-12 pt-10 md:px-12 md:pt-14">
        <p className="mb-6 text-[12px] font-medium uppercase tracking-[0.15em] text-brand">À propos</p>
        <div className="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col gap-4">
            <div className="overflow-hidden rounded-3xl border border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/marion-portrait.jpg"
                alt="Marion, community manager et spécialiste de la relation client à Montpellier"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
            <div className="text-center">
              <p className="font-serif text-2xl text-ink">
                Marion<span className="text-brand">.</span>
              </p>
              <p className="mt-1 text-[13px] text-ink-muted">
                Community management · Relation client
                <br />
                Présentiel dans le Sud de la France et en région lyonnaise
              </p>
            </div>
          </div>
          <div>
            <h1 className="text-balance font-serif text-3xl leading-tight text-ink md:text-[38px]">
              Votre activité mérite d&apos;être vue, choisie et recommandée.
            </h1>
            <p className="mt-5 text-pretty text-[15px] leading-relaxed text-ink-muted">
              Vous êtes passionné par votre métier, et vous le faites bien. Mais le faire savoir, créer du lien avec vos
              clients, leur donner envie de revenir et de parler de vous… c&apos;est un métier à part entière. Le mien.
            </p>
            <p className="mt-4 text-pretty text-[15px] leading-relaxed text-ink-muted">
              Mon rôle, c&apos;est de prendre ce poids de vos épaules : rendre votre activité visible auprès des bonnes
              personnes, puis transformer cette visibilité en clients fidèles qui reviennent et qui vous recommandent.
              Vous gardez votre énergie pour ce que vous savez faire de mieux.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto h-px max-w-5xl bg-line" />

      {/* Mon approche */}
      <section className="mx-auto max-w-3xl px-6 py-10 md:px-12">
        <h2 className="font-serif text-2xl text-ink md:text-[28px]">Ma vision</h2>
        <div className="mt-5 flex flex-col gap-4 text-pretty text-[15px] leading-relaxed text-ink-muted">
          <p>
            J&apos;ai construit mon approche autour d&apos;une conviction simple : la visibilité ne suffit pas. Ce qui
            compte vraiment, c&apos;est de créer un lien durable entre une entreprise et ses clients — celui qui fait
            qu&apos;on revient, qu&apos;on en parle autour de soi, qu&apos;on devient fidèle.
          </p>
          <p>
            Les commerces de proximité et les professionnels de l&apos;immobilier : ce sont des univers qui me
            passionnent. J&apos;aime leur exigence, leur sens du détail et la place qu&apos;ils accordent à la relation
            humaine. C&apos;est pour ces métiers-là que j&apos;ai imaginé une méthode complète, qui relie le community
            management à la relation client.
          </p>
          <p>
            L&apos;objectif est toujours le même : que chaque euro investi en visibilité se transforme en clients qui
            reviennent et qui recommandent — pas en likes qui ne rapportent rien.
          </p>
          <p className="italic text-ink">
            « Mon objectif n&apos;est pas de vous faire poster plus, mais de vous faire grandir mieux. »
          </p>
        </div>
      </section>

      {/* Valeurs */}
      <section className="bg-cream-bg px-6 py-10 md:px-12">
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

      <CtaSection />

      <SiteFooter />
    </main>
  )
}
