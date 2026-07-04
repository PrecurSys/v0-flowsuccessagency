'use client'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

interface FaqAccordionProps {
  questions: { q: string; a: string }[]
  categoryLabel: string
}

export function FaqAccordion({ questions, categoryLabel }: FaqAccordionProps) {
  return (
    <Accordion type="single" collapsible className="flex flex-col gap-2">
      {questions.map((item, i) => (
        <AccordionItem
          key={i}
          value={`${categoryLabel}-${i}`}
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
  )
}
