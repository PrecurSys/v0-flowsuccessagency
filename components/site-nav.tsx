import Link from 'next/link'

export function SiteNav() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-line bg-background/90 px-6 py-4 backdrop-blur-md md:px-12">
      <Link href="/" className="flex flex-col leading-none">
        <span className="font-serif text-xl text-ink">
          Marion<span className="text-brand">.</span>
        </span>
        <span className="mt-1 hidden text-[9px] font-medium uppercase tracking-[0.22em] text-ink-muted sm:block">
          Community management &amp; relation client
        </span>
      </Link>
      <div className="flex items-center gap-5 md:gap-7">
        <Link
          href="/#offres"
          className="hidden text-[13px] text-ink-muted transition-colors hover:text-ink sm:block"
        >
          Offres
        </Link>
        <Link
          href="/realisations"
          className="hidden text-[13px] text-ink-muted transition-colors hover:text-ink sm:block"
        >
          Réalisations
        </Link>
        <Link
          href="/a-propos"
          className="hidden text-[13px] text-ink-muted transition-colors hover:text-ink sm:block"
        >
          À propos
        </Link>
        <Link
          href="/rendez-vous"
          className="rounded-full bg-brand px-5 py-2 text-[13px] text-cream transition-opacity hover:opacity-90"
        >
          Prendre rendez-vous
        </Link>
      </div>
    </nav>
  )
}
