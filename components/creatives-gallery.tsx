import Image from "next/image"
import Link from "next/link"

const creatives = [
  { src: "/creatives/coffee-shop.png", title: "Coffee shop", tag: "Post Instagram" },
  { src: "/creatives/beaute.png", title: "Salon de beauté", tag: "Story produit" },
  { src: "/creatives/mode.png", title: "Boutique de mode", tag: "Collection" },
  { src: "/creatives/immobilier.png", title: "Mandataire immobilier", tag: "Annonce bien" },
]

export function CreativesGallery({ withCta = true }: { withCta?: boolean }) {
  return (
    <section id="realisations" className="px-6 py-20 md:px-12">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-brand">
          Créatives publicitaires
        </p>
        <h2 className="max-w-2xl text-pretty font-serif text-3xl leading-tight text-ink md:text-4xl">
          Des visuels pensés pour vous démarquer
        </h2>
        <p className="mt-4 max-w-xl text-pretty text-[15px] leading-relaxed text-ink-muted">
          Chaque publication est créée sur-mesure, à votre image et adaptée à votre univers. Voici
          quelques exemples de ce qu’on peut imaginer ensemble.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {creatives.map((c) => (
            <figure key={c.title} className="group overflow-hidden rounded-2xl border border-line">
              <div className="relative aspect-[4/5] overflow-hidden bg-cream-bg">
                <Image
                  src={c.src || "/placeholder.svg"}
                  alt={`Exemple de créative publicitaire pour ${c.title}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-2 px-4 py-3">
                <span className="text-[13px] font-medium text-ink">{c.title}</span>
                <span className="text-[11px] text-ink-muted">{c.tag}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {withCta && (
          <div className="mt-10">
            <Link
              href="/rendez-vous"
              className="inline-flex rounded-full bg-brand px-6 py-3 text-[14px] font-medium text-cream transition-opacity hover:opacity-90"
            >
              Je veux des visuels comme ça
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
