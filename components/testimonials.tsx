import { Star } from 'lucide-react'
import { ScrollReveal } from '@/components/scroll-reveal'

const testimonials = [
  {
    name: 'Sophie M.',
    role: 'Gérante de salon de coiffure',
    location: 'Montpellier',
    stars: 5,
    text: "Avant Marion, je postais quand j'y pensais. Maintenant j'ai un vrai fil conducteur sur Instagram, mes clientes me disent qu'elles voient mes publications. Et surtout, elles reviennent plus souvent.",
  },
  {
    name: 'Thomas R.',
    role: 'Mandataire immobilier',
    location: 'Lyon',
    stars: 5,
    text: "Je ne comprenais pas pourquoi mes annonces ne généraient pas de contacts. Marion a restructuré ma présence en ligne et mis en place un suivi client simple. En 3 mois, j'ai doublé mes prises de mandats.",
  },
  {
    name: 'Camille D.',
    role: 'Propriétaire de coffee shop',
    location: 'Montpellier',
    stars: 5,
    text: "Ce que j'apprécie c'est qu'on ne parle pas juste de likes. Marion m'a aidé à comprendre ce qui fait revenir un client et comment le mesurer. Le bouche-à-oreille a explosé depuis qu'on travaille ensemble.",
  },
  {
    name: 'Julie P.',
    role: 'Architecte d\'intérieur',
    location: 'Nîmes',
    stars: 5,
    text: "Je passais des heures sur mes réseaux sans résultat. Marion a posé une vraie stratégie, simplifié ma communication et aujourd'hui mes clients me trouvent grâce à Instagram. Je ne reviendrais pas en arrière.",
  },
  {
    name: 'Marc L.',
    role: 'Gérant d\'agence immobilière',
    location: 'Montpellier',
    stars: 5,
    text: "Marion a compris mon métier très vite. Elle a mis en place un suivi client qui tourne tout seul et une présence en ligne qui génère des estimations. Résultat : plus de mandats, moins de prospection à froid.",
  },
]

function TestimonialCard({ t }: { t: typeof testimonials[number] }) {
  return (
    <div className="w-[340px] shrink-0 rounded-3xl border border-line bg-background p-7">
      {/* Avatar initials */}
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-[14px] font-medium text-cream">
          {t.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <p className="text-[14px] font-medium text-ink">{t.name}</p>
          <p className="text-[11px] text-ink-muted">{t.role} — {t.location}</p>
        </div>
      </div>

      {/* Stars */}
      <div className="mb-3 flex gap-0.5">
        {[...Array(t.stars)].map((_, j) => (
          <Star key={j} className="h-3.5 w-3.5 fill-brand text-brand" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-pretty text-[13px] leading-relaxed text-ink-muted">
        &laquo;&nbsp;{t.text}&nbsp;&raquo;
      </p>
    </div>
  )
}

export function Testimonials() {
  return (
    <section className="bg-cream-bg px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal className="mb-10 text-center">
          <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.15em] text-ink-muted">
            Ils témoignent
          </p>
          <h2 className="text-balance font-serif text-[26px] leading-tight tracking-[-1px] text-ink md:text-[32px]">
            Ce que disent mes clients.
          </h2>
        </ScrollReveal>

        {/* Marquee carousel */}
        <div className="group relative overflow-hidden">
          {/* Fade edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-cream-bg to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-cream-bg to-transparent" />

          <div
            className="flex w-max gap-5 group-hover:[animation-play-state:paused]"
            style={{ animation: 'marquee 35s linear infinite' }}
          >
            {/* First set */}
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} t={t} />
            ))}
            {/* Duplicate for infinite loop */}
            {testimonials.map((t) => (
              <TestimonialCard key={`dup-${t.name}`} t={t} />
            ))}
          </div>
        </div>

        <ScrollReveal className="mt-6 text-center" delay={400}>
          <p className="text-[12px] italic text-ink-muted">
            * Témoignages simulés — les retours réels seront ajoutés prochainement.
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
