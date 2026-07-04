'use client'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const questions = [
  {
    q: 'Est-ce que je peux commencer par une seule offre ?',
    a: "Tout à fait. Community management et relation client peuvent être souscrites séparément. On commence par ce qui correspond le mieux à vos priorités du moment.",
  },
  {
    q: 'Comment savoir quelle formule est adaptée à mon activité ?',
    a: "Le choix ne se fait pas seul devant une page d'offres. On en parle ensemble pendant le premier rendez-vous, selon votre activité, vos besoins et vos priorités du moment.",
  },
  {
    q: 'Est-ce que le premier rendez-vous est offert ?',
    a: "Oui. Le premier échange est offert, sans engagement. C'est un moment pour comprendre votre situation et voir si un accompagnement peut vraiment vous aider.",
  },
]

export function Faq() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-10 md:px-12 md:py-14">
      <div className="mb-8 text-center">
        <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.15em] text-ink-muted">
          Questions fréquentes
        </p>
        <h2 className="text-balance font-serif text-2xl leading-tight text-ink md:text-[28px]">
          Ce que vous vous demandez souvent.
        </h2>
      </div>

      <Accordion type="single" collapsible className="flex flex-col gap-2">
        {questions.map((item, i) => (
          <AccordionItem
            key={i}
            value={`item-${i}`}
            className="rounded-2xl border border-line bg-cream-bg/60 px-6"
          >
            <AccordionTrigger className="py-5 text-left text-[15px] font-medium text-ink hover:no-underline">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-[14px] leading-relaxed text-ink-muted">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
