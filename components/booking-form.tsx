'use client'

import { useState } from 'react'
import { Check, Send } from 'lucide-react'

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // TODO : connecter à un envoi d'email ou une base de données pour recevoir les demandes.
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-brand/30 bg-brand/5 px-6 py-12 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand">
          <Check className="h-6 w-6 text-cream" strokeWidth={2.5} />
        </div>
        <p className="font-serif text-xl text-ink">Merci, votre demande est bien notée&nbsp;!</p>
        <p className="max-w-sm text-[14px] leading-relaxed text-ink-muted">
          Je vous recontacte sous 48h pour convenir d&apos;un créneau qui vous arrange.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nom et prénom" htmlFor="name">
          <input id="name" name="name" type="text" required className={inputClass} placeholder="Camille Durand" />
        </Field>
        <Field label="Nom de votre activité" htmlFor="business">
          <input id="business" name="business" type="text" className={inputClass} placeholder="Mon coffee shop" />
        </Field>
        <Field label="Email" htmlFor="email">
          <input id="email" name="email" type="email" required className={inputClass} placeholder="camille@email.com" />
        </Field>
        <Field label="Téléphone" htmlFor="phone">
          <input id="phone" name="phone" type="tel" className={inputClass} placeholder="06 12 34 56 78" />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Votre secteur" htmlFor="sector">
          <select id="sector" name="sector" className={inputClass} defaultValue="">
            <option value="" disabled>
              Choisir…
            </option>
            <option value="local">Coffee shop · Salon · Boutique</option>
            <option value="realestate">Mandataire immobilier</option>
            <option value="other">Autre</option>
          </select>
        </Field>
        <Field label="Format souhaité" htmlFor="format">
          <select id="format" name="format" className={inputClass} defaultValue="">
            <option value="" disabled>
              Choisir…
            </option>
            <option value="presentiel">En présentiel (Montpellier)</option>
            <option value="visio">En visio</option>
          </select>
        </Field>
      </div>

      <Field label="Votre projet en quelques mots" htmlFor="message">
        <textarea
          id="message"
          name="message"
          rows={4}
          className={inputClass}
          placeholder="Parlez-moi de votre activité et de ce que vous aimeriez améliorer…"
        />
      </Field>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-brand px-7 py-3 text-[15px] font-medium text-cream transition-opacity hover:opacity-90"
      >
        Envoyer ma demande <Send className="h-4 w-4" />
      </button>
    </form>
  )
}

const inputClass =
  'w-full rounded-xl border border-line bg-background px-4 py-2.5 text-[14px] text-ink outline-none transition-colors placeholder:text-ink-muted/60 focus:border-brand'

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-[13px] font-medium text-ink">
        {label}
      </label>
      {children}
    </div>
  )
}
