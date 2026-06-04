import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function CtaSection() {
  return (
    <section id="contact" className="bg-brand px-6 py-20 text-center md:px-12">
      <h2 className="mx-auto max-w-2xl text-balance font-serif text-3xl text-cream md:text-4xl">
        Prêt à vous lancer ?
      </h2>
      <p className="mx-auto mt-4 max-w-md text-pretty text-[15px] leading-relaxed text-cream/85">
        Un premier rendez-vous gratuit d&apos;1 heure pour faire le point sur vos besoins et construire ensemble votre
        stratégie.
      </p>
      <Link
        href="/rendez-vous"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream px-8 py-3.5 text-[15px] font-medium text-brand transition-opacity hover:opacity-90"
      >
        Prendre rendez-vous <ArrowRight className="h-4 w-4" />
      </Link>
    </section>
  )
}
