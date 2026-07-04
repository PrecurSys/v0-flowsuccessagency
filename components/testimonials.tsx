import { MessageSquare } from 'lucide-react'

export function Testimonials() {
  return (
    <section className="bg-cream-bg px-6 py-10 md:px-12 md:py-14">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.15em] text-ink-muted">
            Ils témoignent
          </p>
          <h2 className="text-balance font-serif text-2xl leading-tight text-ink md:text-[28px]">
            Ce que disent mes clients.
          </h2>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 py-6 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand/10">
            <MessageSquare className="h-6 w-6 text-brand" strokeWidth={1.6} />
          </div>
          <p className="max-w-sm text-pretty text-[15px] leading-relaxed text-ink-muted">
            Les premiers retours clients arriveront bientôt ici.
          </p>
        </div>
      </div>
    </section>
  )
}
