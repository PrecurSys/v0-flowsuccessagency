import type { Metadata } from 'next'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { CtaSection } from '@/components/cta-section'
import { FaqAccordion } from '@/components/faq-accordion'

export const metadata: Metadata = {
  title: 'Questions fréquentes — Flow Success Agency',
  description:
    "Réponses aux questions fréquentes sur les offres, l'accompagnement, les résultats et le premier rendez-vous avec Flow Success Agency.",
  alternates: { canonical: 'https://flow-success-agency.fr/faq' },
}

const categories = [
  {
    label: 'Les offres',
    questions: [
      {
        q: 'Est-ce que je peux commencer par une seule offre ?',
        a: "Tout à fait. Community management et relation client peuvent être souscrites séparément. On commence par ce qui correspond le mieux à vos priorités du moment.",
      },
      {
        q: 'Comment savoir quelle formule est adaptée à mon activité ?',
        a: "Le choix ne se fait pas seul devant une page d'offres. On en parle ensemble pendant le premier rendez-vous, selon votre activité, vos besoins et vos priorités du moment.",
      },
      {
        q: 'Est-ce que les offres sont combinables ?',
        a: "Oui. Community management et relation client sont conçus pour fonctionner ensemble. Si vous souscrivez aux deux, un tarif préférentiel s'applique. Les détails sont disponibles sur la page des offres.",
      },
      {
        q: 'Est-ce que vous travaillez avec des modules à la carte ?',
        a: "Oui, il est possible d'ajouter des modules ponctuels comme une campagne SMS, une newsletter ou des supports imprimés. On en parle selon vos besoins au moment de l'échange.",
      },
    ],
  },
  {
    label: "L'accompagnement",
    questions: [
      {
        q: "Quelle est la durée d'engagement minimum ?",
        a: "Le premier engagement est de 3 mois. C'est le temps minimum pour installer une vraie régularité et commencer à voir des résultats. Ensuite, la collaboration continue au mois.",
      },
      {
        q: 'Comment se passe la collaboration au quotidien ?',
        a: "On commence par un échange approfondi pour comprendre votre activité et vos clients. Ensuite je prends en main la partie qui me concerne, avec des points réguliers pour ajuster et vous tenir informé de ce qui avance.",
      },
      {
        q: 'Est-ce que vous créez aussi les visuels ?',
        a: "Je crée les contenus adaptés à votre univers, en cohérence avec votre identité visuelle. Pour les supports imprimés ou les créations graphiques plus poussées, on en discute au cas par cas.",
      },
      {
        q: 'Sur quels réseaux sociaux travaillez-vous ?',
        a: "Principalement Instagram, qui reste le réseau le plus pertinent pour les commerces de proximité et les professionnels de l'immobilier. D'autres canaux peuvent être envisagés selon votre activité et votre clientèle.",
      },
    ],
  },
  {
    label: 'Les résultats',
    questions: [
      {
        q: 'Comment les résultats sont-ils suivis ?',
        a: "Vous recevez des bilans réguliers, clairs et utiles pour suivre ce qui avance. Pas de tableaux de bord complexes : des données choisies, interprétées et mises en perspective par rapport à vos objectifs.",
      },
      {
        q: 'Combien de temps avant de voir des résultats ?',
        a: "Les premiers effets — hausse des interactions, meilleure régularité, retours clients — se voient souvent dès le premier mois. La fidélisation et la recommandation s'installent sur 3 à 6 mois. C'est pour ça que l'engagement de 3 mois est important.",
      },
    ],
  },
  {
    label: 'Le premier rendez-vous',
    questions: [
      {
        q: 'Est-ce que le premier rendez-vous est offert ?',
        a: "Oui. Le premier échange est offert, sans engagement. C'est un moment pour comprendre votre situation et voir si un accompagnement peut vraiment vous aider.",
      },
      {
        q: "Est-ce que ce rendez-vous m'engage à quoi que ce soit ?",
        a: "Non. Ce premier échange est une conversation, pas un engagement. Si on décide de travailler ensemble, on formalise ça dans un second temps avec un devis et un contrat.",
      },
      {
        q: 'Peut-on se retrouver en présentiel ?',
        a: "Oui, si vous êtes dans le Sud de la France ou en région lyonnaise, on peut se retrouver en présentiel — chez vous ou autour d'un café. Sinon, l'échange se fait en visio, partout en France.",
      },
    ],
  },
]

// All FAQ items flattened for schema.org
const allQuestions = categories.flatMap((c) => c.questions)

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: allQuestions.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
}

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <SiteNav />

      <section className="mx-auto max-w-5xl px-6 pb-8 pt-10 md:px-12 md:pt-14">
        <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.15em] text-brand">
          Questions fréquentes
        </p>
        <h1 className="max-w-2xl text-balance font-serif text-3xl leading-tight text-ink md:text-[38px]">
          Ce que vous vous demandez souvent.
        </h1>
        <p className="mt-4 max-w-lg text-pretty text-[15px] leading-relaxed text-ink-muted">
          Si vous ne trouvez pas la réponse à votre question ici, le plus simple est d&apos;en parler directement lors
          d&apos;un premier échange.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16 md:px-12">
        <div className="flex flex-col gap-10">
          {categories.map((cat) => (
            <div key={cat.label}>
              <div className="mb-4 flex items-center gap-4">
                <h2 className="shrink-0 font-serif text-lg text-ink">{cat.label}</h2>
                <span className="h-px flex-1 bg-line" />
              </div>
              <FaqAccordion questions={cat.questions} categoryLabel={cat.label} />
            </div>
          ))}
        </div>
      </section>

      <CtaSection />

      <SiteFooter />
    </main>
  )
}
