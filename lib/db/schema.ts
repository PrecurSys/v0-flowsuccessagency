import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core"

export const bookingRequests = pgTable("booking_requests", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  sector: text("sector"),
  city: text("city"),
  message: text("message"),
  status: text("status").notNull().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
})

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  name: text("name"),
  businessName: text("business_name"),
  sector: text("sector"),
  details: text("details"),
  source: text("source").notNull().default("guide"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
})
