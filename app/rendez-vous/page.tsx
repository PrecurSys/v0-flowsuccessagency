import type { Metadata } from 'next'
import { Clock, MapPin, Gift } from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { BookingForm } from '@/components/booking-form'

export const metadata: Metadata = {
  title: 'Prendre rendez-vous — Marion',
  description:
    "Réservez votre premier rendez-vous d'1 heure, offert et sans engagement, pour faire le point sur vos besoins en community management et relation client.",
}

const highlights = [
  { icon: Clock, title: '1 heure', text: 'Le temps d’échanger en profondeur sur votre activité et vos objectifs.' },
  { icon: Gift, title: 'Offert', text: 'Le premier rendez-vous est gratuit et sans engagement.' },
  { icon: MapPin, title: 'En présentiel', text: 'Chez vous ou autour d’un café, à Montpellier et alentours.' },
]

export default function RendezVousPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteNav />

      <section className="mx-auto max-w-5xl px-6 pb-16 pt-16 md:px-12 md:pt-24">
        <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.15em] text-brand">Prendre rendez-vous</p>
        <h1 className="max-w-2xl text-balance font-serif text-3xl leading-tight text-ink md:text-[38px]">
          Faisons le point ensemble, autour d&apos;un café.
        </h1>
        <p className="mt-5 max-w-xl text-pretty text-[15px] leading-relaxed text-ink-muted">
          Réservez votre premier rendez-vous d&apos;1 heure, offert et sans engagement. On parle de votre activité, de
          vos objectifs, et je vous propose une stratégie adaptée.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {highlights.map((h) => {
            const Icon = h.icon
            return (
              <div key={h.title} className="rounded-2xl border border-line bg-cream-bg/60 p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-brand/10">
                  <Icon className="h-5 w-5 text-brand" strokeWidth={1.8} />
                </div>
                <p className="text-[15px] font-medium text-ink">{h.title}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-ink-muted">{h.text}</p>
              </div>
            )
          })}
        </div>

        <div className="mt-12 rounded-3xl border border-line bg-cream-bg/40 p-7 md:p-10">
          <h2 className="mb-1 font-serif text-2xl text-ink">Votre demande</h2>
          <p className="mb-6 text-[14px] text-ink-muted">
            Remplissez ce formulaire, je vous recontacte sous 48h pour fixer un créneau.
          </p>
          <BookingForm />
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
