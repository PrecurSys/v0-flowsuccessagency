"use client"

import { useActionState } from "react"
import { submitLead, type LeadState } from "@/app/actions/lead"
import { Check } from "lucide-react"

const initial: LeadState = { ok: false }

export function LeadMagnet() {
  const [state, action, pending] = useActionState(submitLead, initial)

  return (
    <section id="guide" className="bg-brand-deep px-6 py-20 text-cream md:px-12">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
        <div>
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-lavender-soft">
            Guide offert
          </p>
          <h2 className="text-pretty font-serif text-3xl leading-tight md:text-4xl">
            10 idées de contenu qui attirent des clients
          </h2>
          <p className="mt-4 max-w-md text-pretty text-[15px] leading-relaxed text-cream/80">
            Un guide court et concret, pensé pour les commerces et indépendants : des idées de
            publications faciles à mettre en place, sans y passer des heures.
          </p>
          <ul className="mt-6 flex flex-col gap-2.5">
            {[
              "Des formats qui donnent envie de pousser la porte",
              "Quoi publier quand on n’a « rien à dire »",
              "La routine simple pour rester régulier",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[14px] text-cream/90">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-lavender-soft" strokeWidth={2.5} />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-cream p-7 text-ink">
          {state.ok ? (
            <div className="flex flex-col items-center gap-3 py-8 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-cream">
                <Check className="h-6 w-6" strokeWidth={2.5} />
              </div>
              <p className="font-serif text-xl">C’est noté, merci !</p>
              <p className="max-w-xs text-pretty text-[14px] leading-relaxed text-ink-muted">
                Le guide vous a été envoyé par email. Pensez à vérifier vos spams.
              </p>
            </div>
          ) : (
            <form action={action} className="flex flex-col gap-3">
              <p className="font-serif text-lg">Recevoir le guide gratuitement</p>
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />
              <input type="hidden" name="source" value="guide" />
              <input
                type="text"
                name="name"
                placeholder="Votre prénom"
                className="w-full rounded-xl border border-line bg-cream-bg px-4 py-2.5 text-[14px] outline-none focus:border-brand"
              />
              <input
                type="email"
                name="email"
                required
                placeholder="Votre email"
                className="w-full rounded-xl border border-line bg-cream-bg px-4 py-2.5 text-[14px] outline-none focus:border-brand"
              />
              {state.error && <p className="text-[13px] text-red-600">{state.error}</p>}
              <button
                type="submit"
                disabled={pending}
                className="mt-1 rounded-full bg-brand px-6 py-3 text-[14px] font-medium text-cream transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {pending ? "Envoi…" : "Recevoir le guide"}
              </button>
              <p className="text-center text-[11px] leading-relaxed text-ink-muted">
                En vous inscrivant, vous acceptez de recevoir le guide et des conseils occasionnels.
                Désinscription en un clic. Voir la{" "}
                <a href="/confidentialite" className="underline">
                  politique de confidentialité
                </a>
                .
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
