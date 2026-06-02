'use client'

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export function SiteNav() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-line bg-background/90 px-6 py-4 backdrop-blur-md md:px-12">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand font-serif text-base text-cream">
          M
        </div>
        <span className="text-[15px] font-medium text-ink">[Votre nom]</span>
      </div>
      <div className="flex items-center gap-5 md:gap-7">
        <button
          onClick={() => scrollTo('offres')}
          className="hidden text-[13px] text-ink-muted transition-colors hover:text-ink sm:block"
        >
          Offres
        </button>
        <button
          onClick={() => scrollTo('contact')}
          className="hidden text-[13px] text-ink-muted transition-colors hover:text-ink sm:block"
        >
          À propos
        </button>
        <button
          onClick={() => scrollTo('contact')}
          className="rounded-full bg-brand px-5 py-2 text-[13px] text-cream transition-opacity hover:opacity-90"
        >
          Prendre rendez-vous
        </button>
      </div>
    </nav>
  )
}
