"use server"

import { db } from "@/lib/db"
import { leads } from "@/lib/db/schema"

export type LeadState = { ok: boolean; error?: string }

export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  // Honeypot anti-spam
  if (formData.get("company")) return { ok: true }

  const email = String(formData.get("email") ?? "").trim()
  const name = String(formData.get("name") ?? "").trim()
  const source = String(formData.get("source") ?? "guide").trim()

  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return { ok: false, error: "Merci d’indiquer une adresse email valide." }
  }

  try {
    await db.insert(leads).values({ email, name: name || null, source })
  } catch (err) {
    console.log("[v0] submitLead db error:", err)
    return { ok: false, error: "Une erreur est survenue. Merci de réessayer." }
  }

  // Notification email (optionnelle)
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.BOOKING_NOTIFICATION_EMAIL
  if (apiKey && to) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: "Marion <onboarding@resend.dev>",
          to: [to],
          subject: "Nouveau téléchargement du guide",
          text: `Nouveau lead (${source})\n\nEmail : ${email}\nNom : ${name || "—"}`,
        }),
      })
    } catch (err) {
      console.log("[v0] submitLead email error:", err)
    }
  }

  return { ok: true }
}
