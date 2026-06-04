"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

export function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      if (!localStorage.getItem("cookie-consent")) setVisible(true)
    } catch {
      // localStorage indisponible — on n'affiche rien
    }
  }, [])

  function decide(choice: "accepted" | "declined") {
    try {
      localStorage.setItem("cookie-consent", choice)
    } catch {
      // ignore
    }
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-[100] px-4 pb-4">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 rounded-2xl border border-line bg-cream p-5 shadow-lg sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] leading-relaxed text-ink-muted">
          Ce site utilise des cookies de mesure d’audience anonymisée. Vous pouvez les accepter ou
          les refuser. En savoir plus dans la{" "}
          <Link href="/confidentialite" className="underline">
            politique de confidentialité
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            onClick={() => decide("declined")}
            className="rounded-full border border-line px-4 py-2 text-[13px] text-ink transition-colors hover:bg-cream-bg"
          >
            Refuser
          </button>
          <button
            onClick={() => decide("accepted")}
            className="rounded-full bg-brand px-4 py-2 text-[13px] font-medium text-cream transition-opacity hover:opacity-90"
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  )
}
