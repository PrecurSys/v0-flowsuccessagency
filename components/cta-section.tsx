import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function CtaSection() {
  return (
    <section id="contact" className="bg-brand px-6 py-10 text-center md:px-12">
      <div className="mx-auto max-w-xl">
        <h2 className="text-balance font-serif text-2xl text-cream md:text-3xl">
          Vous voulez faire le point&nbsp;?
        </h2>
        <p className="mt-3 text-pretty text-[14px] leading-relaxed text-cream/80">
          Réservez un créneau pour parler de votre activité, de votre visibilité et des actions
          qui pourraient vous aider à avancer plus clairement.
        </p>
        <Link
          href="/rendez-vous"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-cream px-7 py-3 text-[14px] font-medium text-brand transition-opacity hover:opacity-90"
        >
          Prendre rendez-vous <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
