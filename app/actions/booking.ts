"use server"

import { db } from "@/lib/db"
import { bookingRequests } from "@/lib/db/schema"
import { Resend } from "resend"

export type BookingState = {
  status: "idle" | "success" | "error"
  message?: string
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function submitBooking(_prev: BookingState, formData: FormData): Promise<BookingState> {
  const name = String(formData.get("name") ?? "").trim()
  const email = String(formData.get("email") ?? "").trim()
  const phone = String(formData.get("phone") ?? "").trim()
  const sector = String(formData.get("sector") ?? "").trim()
  const city = String(formData.get("city") ?? "").trim()
  const message = String(formData.get("message") ?? "").trim()

  // Honeypot anti-spam
  if (String(formData.get("fax_number") ?? "").trim() !== "") {
    return { status: "success" }
  }

  if (!name || !email) {
    return { status: "error", message: "Merci d'indiquer au moins votre nom et votre email." }
  }
  if (!isValidEmail(email)) {
    return { status: "error", message: "L'adresse email ne semble pas valide." }
  }

  try {
    await db.insert(bookingRequests).values({
      name,
      email,
      phone: phone || null,
      sector: sector || null,
      city: city || null,
      message: message || null,
    })
  } catch (err) {
    console.log("[v0] booking insert error:", err)
    return {
      status: "error",
      message: "Une erreur est survenue lors de l'enregistrement. Réessayez dans un instant.",
    }
  }

  // Notification email (optionnelle — uniquement si Resend est configuré)
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.BOOKING_NOTIFICATION_EMAIL
  if (apiKey && to) {
    try {
      const resend = new Resend(apiKey)
      await resend.emails.send({
        from: "Site Marion <onboarding@resend.dev>",
        to,
        replyTo: email,
        subject: `Nouvelle demande de rendez-vous — ${name}`,
        text: [
          `Nom : ${name}`,
          `Email : ${email}`,
          `Téléphone : ${phone || "—"}`,
          `Secteur : ${sector || "—"}`,
          `Ville : ${city || "—"}`,
          "",
          "Message :",
          message || "—",
        ].join("\n"),
      })
    } catch (err) {
      console.log("[v0] booking email error:", err)
      // On n'échoue pas la demande si l'email ne part pas : elle est déjà enregistrée.
    }
  }

  return { status: "success" }
}
