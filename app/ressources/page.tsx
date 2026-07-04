import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Instagram } from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { CtaSection } from '@/components/cta-section'

export const metadata: Metadata = {
  title: 'Ressources — Flow Success Agency',
  description:
    "Articles, cas pratiques et réflexions pour aider les indépendants à mieux comprendre leur visibilité, leur relation client et leur présence locale.",
  alternates: { canonical: 'https://flow-success-agency.fr/ressources' },
}

const articles = [
  {
    href: '/ressources/articles/pourquoi-les-clients-reviennent',
    category: 'Article',
    title: 'Pourquoi un client retourne toujours dans les mêmes endroits',
    excerpt:
      "Ce n'est pas une question de tarif. Ce n'est pas toujours une question de qualité non plus. C'est une question de lien.",
  },
  {
    href: '/ressources/articles/ce-que-votre-client-regarde-avant-de-venir',
    category: 'Article',
    title: 'Ce que vos clients regardent avant même de pousser votre porte',
    excerpt:
      "Avant de venir chez vous, vos clients font quelque chose que vous ne voyez pas : ils vous cherchent.",
  },
]

const casPratiques = [
  {
    href: '/ressources/cas-pratiques/coffee-shop',
    category: 'Cas pratique',
    title: 'Un coffee shop qui publie régulièrement, mais qui ne crée pas vraiment de lien',
    excerpt:
      "Un beau compte Instagram, des publications régulières, et pourtant peu d'interactions. Ce qui bloque, et comment y remédier.",
  },
  {
    href: '/ressources/cas-pratiques/agent-immobilier',
    category: 'Cas pratique',
    title: 'Un mandataire immobilier qui veut inspirer confiance avant le premier appel',
    excerpt:
      "Une bonne expérience terrain mais une présence en ligne quasi inexistante. Comment construire une visibilité qui précède la conversation.",
  },
]

function ResourceCard({
  href,
  category,
  title,
  excerpt,
  isCasPratique,
}: {
  href: string
  category: string
  title: string
  excerpt: string
  isCasPratique?: boolean
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col rounded-3xl border border-line bg-cream-bg/60 p-7 transition-colors hover:border-brand/40"
    >
      <span
        className={`mb-4 self-start rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] ${
          isCasPratique
            ? 'bg-brand/10 text-brand'
            : 'bg-ink/5 text-ink-muted'
        }`}
      >
        {category}
      </span>
      <h3 className="font-serif text-[17px] leading-snug text-ink group-hover:text-brand transition-colors">
        {title}
      </h3>
      <p className="mt-3 flex-1 text-[13px] leading-relaxed text-ink-muted">{excerpt}</p>
      <div className="mt-5 flex items-center gap-1.5 text-[13px] font-medium text-brand">
        Lire <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  )
}

export default function RessourcesPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteNav />

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 pb-8 pt-10 md:px-12 md:pt-14">
        <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.15em] text-brand">
          Ressources
        </p>
        <h1 className="max-w-2xl text-balance font-serif text-3xl leading-tight text-ink md:text-[38px]">
          Pour mieux comprendre ce qui donne envie à vos clients de vous choisir, de revenir et de parler de vous.
        </h1>
        <p className="mt-4 max-w-lg text-pretty text-[15px] leading-relaxed text-ink-muted">
          Des articles, analyses et cas pratiques pour les indépendants qui veulent prendre du recul sur leur
          visibilité, leur relation client et leur présence locale.
        </p>
      </section>

      {/* Articles */}
      <section className="mx-auto max-w-5xl px-6 pb-12 pt-4 md:px-12">
        <div className="mb-6 flex items-center gap-4">
          <h2 className="font-serif text-xl text-ink">Articles & réflexions</h2>
          <span className="h-px flex-1 bg-line" />
        </div>
        <p className="mb-6 text-[14px] text-ink-muted">
          Pour prendre du recul sur votre visibilité, votre relation client et la façon dont vos clients vous perçoivent.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {articles.map((a) => (
            <ResourceCard key={a.href} {...a} />
          ))}
        </div>
      </section>

      {/* Cas pratiques */}
      <section className="mx-auto max-w-5xl px-6 pb-12 md:px-12">
        <div className="mb-6 flex items-center gap-4">
          <h2 className="font-serif text-xl text-ink">Cas pratiques</h2>
          <span className="h-px flex-1 bg-line" />
        </div>
        <p className="mb-2 text-[14px] text-ink-muted">
          Des situations fictives, mais inspirées de problématiques fréquentes rencontrées par les indépendants.
        </p>
        <p className="mb-6 text-[12px] italic text-ink-muted">
          Les cas présentés ici sont fictifs et ne correspondent à aucun client réel.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {casPratiques.map((c) => (
            <ResourceCard key={c.href} {...c} isCasPratique />
          ))}
        </div>
      </section>

      {/* Instagram */}
      <section className="bg-cream-bg px-6 py-10 md:px-12">
        <div className="mx-auto max-w-5xl flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="mb-2 text-[12px] font-medium uppercase tracking-[0.15em] text-ink-muted">
              Sur Instagram
            </p>
            <h2 className="font-serif text-xl text-ink md:text-2xl">
              Des observations et réflexions chaque semaine.
            </h2>
            <p className="mt-2 max-w-md text-[14px] leading-relaxed text-ink-muted">
              Je partage sur Instagram des conseils et réflexions pour aider les indépendants à mieux communiquer,
              créer du lien et rester présents dans l&apos;esprit de leurs clients.
            </p>
          </div>
          <a
            href="https://www.instagram.com/marion.flowsuccessagency"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand px-6 py-3 text-[14px] font-medium text-cream transition-opacity hover:opacity-90"
          >
            <Instagram className="h-4 w-4" />
            Suivre sur Instagram
          </a>
        </div>
      </section>

      <CtaSection />

      <SiteFooter />
    </main>
  )
}
