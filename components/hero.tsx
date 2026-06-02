export function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-16 pt-16 md:px-12 md:pt-24">
      <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.15em] text-brand">
        Community management · Relation client
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-line bg-cream-bg/60 p-7 transition-colors hover:border-brand md:p-9">
          <h1 className="text-balance font-serif text-3xl leading-tight text-ink md:text-[34px]">
            Votre activité, vue et choisie.
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
            Accompagnement community management et relation client pour les professionnels indépendants qui veulent
            grandir.
          </p>
        </div>

        <div className="rounded-3xl border border-line bg-cream-bg/60 p-7 transition-colors hover:border-brand md:p-9">
          <h2 className="text-balance font-serif text-3xl leading-tight text-ink md:text-[34px]">
            Attirez. Fidélisez. Recommencez.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
            Deux expertises complémentaires pour transformer votre présence en ligne en véritable moteur de croissance.
          </p>
        </div>
      </div>
    </section>
  )
}
