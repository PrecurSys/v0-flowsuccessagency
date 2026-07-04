import Link from "next/link"
import { Instagram, ArrowRight } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-line px-6 py-12 md:px-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div>
            <p className="font-serif text-lg text-ink">
              Marion<span className="text-brand">.</span>
            </p>
            <p className="mt-1 text-[13px] text-ink-muted">
              Community management &amp; relation client
            </p>
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-cream-bg px-3 py-1 text-[12px] font-medium text-ink-muted">
              Montpellier &middot; Lyon
            </div>
            <div className="mt-3">
              <a
                href="https://www.instagram.com/marion.flowsuccessagency"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] text-ink-muted transition-colors hover:text-brand"
              >
                <Instagram className="h-3.5 w-3.5" />
                @marion.flowsuccessagency
              </a>
            </div>
          </div>

          <nav className="flex flex-col gap-2 text-[13px]" aria-label="Pages">
            <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-ink-muted">
              Navigation
            </span>
            <Link href="/offres" className="text-ink-muted transition-colors hover:text-ink">
              Offres
            </Link>
            <Link href="/ressources" className="text-ink-muted transition-colors hover:text-ink">
              Ressources
            </Link>
            <Link href="/a-propos" className="text-ink-muted transition-colors hover:text-ink">
              À propos
            </Link>
            <Link href="/faq" className="text-ink-muted transition-colors hover:text-ink">
              FAQ
            </Link>
          </nav>

          <nav className="flex flex-col gap-2 text-[13px]" aria-label="Informations légales">
            <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-ink-muted">
              Légal
            </span>
            <Link href="/mentions-legales" className="text-ink-muted transition-colors hover:text-ink">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="text-ink-muted transition-colors hover:text-ink">
              Confidentialité
            </Link>
            <Link href="/cgv" className="text-ink-muted transition-colors hover:text-ink">
              CGV
            </Link>
          </nav>

          <div className="flex flex-col gap-3">
            <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-ink-muted">
              Un projet&nbsp;?
            </span>
            <Link
              href="/rendez-vous"
              className="btn-hover inline-flex items-center gap-2 rounded-full bg-brand px-6 py-2.5 text-[13px] font-medium text-cream"
            >
              Prendre rendez-vous <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="border-t border-line pt-5">
          <p className="text-[12px] text-ink-muted">
            © {new Date().getFullYear()} Marion Junique · Flow Success Agency · Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}
