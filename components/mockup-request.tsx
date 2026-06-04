"use client"

import { useActionState } from "react"
import { submitLead, type LeadState } from "@/app/actions/lead"
import { Check, Sparkles } from "lucide-react"

const initial: LeadState = { ok: false }

const inputClass =
  "w-full rounded-xl border border-line bg-cream-bg px-4 py-2.5 text-[14px] text-ink outline-none focus:border-brand"

export function MockupRequest() {
  const [state, action, pending] = useActionState(submitLead, initial)

  return (
    <section id="maquette" className="bg-brand-deep px-6 py-20 text-cream md:px-12">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
        <div>
          <p className="mb-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-lavender-soft">
            <Sparkles className="h-3.5 w-3.5" />
            Offert, sans engagement
          </p>
          <h2 className="text-pretty font-serif text-3xl leading-tight md:text-4xl">
            Pas encore convaincue&nbsp;? Recevez une maquette adaptée à votre secteur
          </h2>
          <p className="mt-4 max-w-md text-pretty text-[15px] leading-relaxed text-cream/80">
            Plutôt que de vous demander de me faire confiance sur parole, je préfère vous montrer.
            Dites-moi quelques mots sur votre activité&nbsp;: je vous prépare une maquette
            personnalisée qui illustre l&apos;ensemble de mes offres&nbsp;— posts, stories et
            ligne éditoriale&nbsp;— déclinées pour votre secteur.
          </p>
          <ul className="mt-6 flex flex-col gap-2.5">
            {[
              "Des exemples concrets sur toutes les offres, pas juste un visuel",
              "Pensée pour votre secteur et votre univers",
              "Aucune obligation : vous voyez avant de décider",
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
              <p className="font-serif text-xl">Demande reçue, merci&nbsp;!</p>
              <p className="max-w-xs text-pretty text-[14px] leading-relaxed text-ink-muted">
                Je prépare votre maquette et je reviens vers vous très vite par email. Pensez à
                vérifier vos spams.
              </p>
            </div>
          ) : (
            <form action={action} className="flex flex-col gap-3">
              <p className="font-serif text-lg">Demander ma maquette gratuite</p>
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />
              <input type="hidden" name="source" value="maquette" />
              <input type="text" name="name" placeholder="Votre prénom" className={inputClass} />
              <input
                type="email"
                name="email"
                required
                placeholder="Votre email"
                className={inputClass}
              />
              <input
                type="text"
                name="businessName"
                placeholder="Nom de votre activité / compte Instagram"
                className={inputClass}
              />
              <select name="sector" className={inputClass} defaultValue="">
                <option value="" disabled>
                  Votre secteur…
                </option>
                <option>Coffee shop / Restaurant</option>
                <option>Salon de beauté / Bien-être</option>
                <option>Boutique / Mode</option>
                <option>Mandataire immobilier</option>
                <option>Autre</option>
              </select>
              <textarea
                name="details"
                rows={3}
                placeholder="En quelques mots, votre activité et ce que vous aimeriez mettre en avant"
                className={`${inputClass} resize-none`}
              />
              {state.error && <p className="text-[13px] text-red-600">{state.error}</p>}
              <button
                type="submit"
                disabled={pending}
                className="mt-1 rounded-full bg-brand px-6 py-3 text-[14px] font-medium text-cream transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {pending ? "Envoi…" : "Recevoir ma maquette"}
              </button>
              <p className="text-center text-[11px] leading-relaxed text-ink-muted">
                Vos informations servent uniquement à préparer votre maquette et à vous recontacter.
                Voir la{" "}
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
