import type { ReactNode } from "react"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"

export function LegalPage({
  title,
  updatedAt,
  children,
}: {
  title: string
  updatedAt: string
  children: ReactNode
}) {
  return (
    <main className="min-h-screen bg-background">
      <SiteNav />
      <article className="mx-auto max-w-3xl px-6 py-16 md:px-8">
        <h1 className="text-balance font-serif text-4xl leading-tight text-ink">{title}</h1>
        <p className="mt-2 text-[13px] text-ink-muted">Dernière mise à jour : {updatedAt}</p>
        <div className="mt-10 flex flex-col gap-8 text-[15px] leading-relaxed text-ink">{children}</div>
      </article>
      <SiteFooter />
    </main>
  )
}

export function LegalSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="font-serif text-xl text-ink">{heading}</h2>
      <div className="flex flex-col gap-2 text-ink-muted">{children}</div>
    </section>
  )
}
