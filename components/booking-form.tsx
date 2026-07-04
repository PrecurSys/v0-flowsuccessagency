'use client'

import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { Check, Send, AlertCircle } from 'lucide-react'
import { submitBooking, type BookingState } from '@/app/actions/booking'

const initialState: BookingState = { status: 'idle' }

export function BookingForm() {
  const [state, formAction] = useActionState(submitBooking, initialState)

  if (state.status === 'success') {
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
    <form action={formAction} className="flex flex-col gap-5">
      {/* Honeypot anti-spam — masqué aux humains */}
      <input
        type="text"
        name="fax_number"
        tabIndex={-1}
        autoComplete="new-password"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 overflow-hidden opacity-0"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nom et prénom" htmlFor="name">
          <input id="name" name="name" type="text" required className={inputClass} placeholder="Camille Durand" />
        </Field>
        <Field label="Email" htmlFor="email">
          <input id="email" name="email" type="email" required className={inputClass} placeholder="camille@email.com" />
        </Field>
        <Field label="Téléphone" htmlFor="phone">
          <input id="phone" name="phone" type="tel" className={inputClass} placeholder="06 12 34 56 78" />
        </Field>
        <Field label="Ville / secteur géographique" htmlFor="city">
          <input id="city" name="city" type="text" className={inputClass} placeholder="Montpellier, Lattes…" />
        </Field>
      </div>

      <Field label="Votre secteur d'activité" htmlFor="sector">
        <select id="sector" name="sector" className={inputClass} defaultValue="">
          <option value="" disabled>
            Choisir…
          </option>
          <option value="Commerce de proximité">Commerce de proximité</option>
          <option value="Professionnel de l'immobilier">Professionnel de l'immobilier</option>
          <option value="Agence">Agence</option>
          <option value="Autre">Autre</option>
        </select>
      </Field>

      <Field label="Votre projet en quelques mots" htmlFor="message">
        <textarea
          id="message"
          name="message"
          rows={4}
          className={inputClass}
          placeholder="Parlez-moi de votre activité et de ce que vous aimeriez améliorer…"
        />
      </Field>

      {state.status === 'error' && state.message && (
        <p className="flex items-center gap-2 text-[13px] text-red-600">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {state.message}
        </p>
      )}

      <SubmitButton />
    </form>
  )
}

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-brand px-7 py-3 text-[15px] font-medium text-cream transition-opacity hover:opacity-90 disabled:opacity-60"
    >
      {pending ? 'Envoi…' : 'Envoyer ma demande'} <Send className="h-4 w-4" />
    </button>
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
