import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t border-line px-6 py-10 md:px-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <p className="font-serif text-lg text-ink">
              Marion<span className="text-brand">.</span>
            </p>
            <p className="mt-1 text-[13px] text-ink-muted">
              Community management &amp; relation client
            </p>
            <p className="text-[13px] text-ink-muted">Présentiel · Montpellier &amp; alentours</p>
          </div>

          <nav className="flex flex-col gap-2 text-[13px]" aria-label="Pages">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
              Navigation
            </span>
            <Link href="/#offres" className="text-ink-muted transition-colors hover:text-ink">
              Offres
            </Link>
            <Link href="/#maquette" className="text-ink-muted transition-colors hover:text-ink">
              Maquette offerte
            </Link>
            <Link href="/a-propos" className="text-ink-muted transition-colors hover:text-ink">
              À propos
            </Link>
            <Link href="/rendez-vous" className="text-ink-muted transition-colors hover:text-ink">
              Prendre rendez-vous
            </Link>
          </nav>

          <nav className="flex flex-col gap-2 text-[13px]" aria-label="Informations légales">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
              Légal
            </span>
            <Link
              href="/mentions-legales"
              className="text-ink-muted transition-colors hover:text-ink"
            >
              Mentions légales
            </Link>
            <Link
              href="/confidentialite"
              className="text-ink-muted transition-colors hover:text-ink"
            >
              Confidentialité
            </Link>
            <Link href="/cgv" className="text-ink-muted transition-colors hover:text-ink">
              CGV
            </Link>
          </nav>
        </div>

        <div className="border-t border-line pt-5">
          <p className="text-[12px] text-ink-muted">
            © {new Date().getFullYear()} Marion · Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}
