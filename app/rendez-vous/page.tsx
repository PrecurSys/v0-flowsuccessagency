import type { Metadata } from 'next'
import { MapPin, Video } from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Prendre rendez-vous — Flow Success Agency',
  description:
    "Réservez un premier échange offert pour faire le point sur votre activité et voir si un accompagnement Flow Success Agency peut vraiment vous aider.",
  alternates: { canonical: 'https://flow-success-agency.fr/rendez-vous' },
}

const highlights = [
  {
    icon: MapPin,
    title: 'En présentiel',
    text: "Chez vous ou autour d'un café, dans le Sud de la France et en région lyonnaise.",
  },
  {
    icon: Video,
    title: 'En visio',
    text: "Partout en France, selon votre préférence.",
  },
]

export default function RendezVousPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteNav />

      <section className="mx-auto max-w-3xl px-6 pb-10 pt-10 md:px-12 md:pt-14">
        <p className="mb-6 text-[12px] font-medium uppercase tracking-[0.15em] text-brand">
          Prendre rendez-vous
        </p>
        <h1 className="max-w-2xl text-balance font-serif text-3xl leading-tight text-ink md:text-[38px]">
          Réservez un premier échange offert.
        </h1>
        <p className="mt-5 max-w-xl text-pretty text-[15px] leading-relaxed text-ink-muted">
          Ce rendez-vous permet de comprendre votre activité, vos besoins et vos priorités, et de voir si un
          accompagnement peut vraiment vous aider.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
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

        {/* Calendly embed — remplacer VOTRE_LIEN_CALENDLY par votre lien */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-line bg-cream-bg/40">
          <div
            className="calendly-inline-widget"
            data-url="https://calendly.com/VOTRE_LIEN_CALENDLY"
            style={{ minWidth: '320px', height: '700px' }}
          />
          <script
            type="text/javascript"
            src="https://assets.calendly.com/assets/external/widget.js"
            async
          />
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
