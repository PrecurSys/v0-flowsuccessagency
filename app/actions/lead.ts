"use server"

import { db } from "@/lib/db"
import { leads } from "@/lib/db/schema"

export type LeadState = { ok: boolean; error?: string }

export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  // Honeypot anti-spam
  if (formData.get("fax_number")) return { ok: true }

  const email = String(formData.get("email") ?? "").trim()
  const name = String(formData.get("name") ?? "").trim()
  const businessName = String(formData.get("businessName") ?? "").trim()
  const sector = String(formData.get("sector") ?? "").trim()
  const details = String(formData.get("details") ?? "").trim()
  const source = String(formData.get("source") ?? "maquette").trim()

  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return { ok: false, error: "Merci d’indiquer une adresse email valide." }
  }

  try {
    await db.insert(leads).values({
      email,
      name: name || null,
      businessName: businessName || null,
      sector: sector || null,
      details: details || null,
      source,
    })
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
          subject: "Nouvelle demande de maquette",
          text: `Nouvelle demande de maquette gratuite\n\nPrénom : ${name || "—"}\nEmail : ${email}\nActivité : ${businessName || "—"}\nSecteur : ${sector || "—"}\n\nMessage :\n${details || "—"}`,
        }),
      })
    } catch (err) {
      console.log("[v0] submitLead email error:", err)
    }
  }

  return { ok: true }
}
