import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, bigint, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Contact inquiries — submitted from the public contact form.
 */
export const inquiries = mysqlTable("inquiries", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 30 }),
  service: varchar("service", { length: 100 }),
  message: text("message").notNull(),
  status: mysqlEnum("status", ["new", "read", "replied", "archived"]).default("new").notNull(),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Inquiry = typeof inquiries.$inferSelect;
export type InsertInquiry = typeof inquiries.$inferInsert;

/**
 * Available time slots for appointments.
 * Admin creates these; clients book them.
 */
export const timeSlots = mysqlTable("time_slots", {
  id: int("id").autoincrement().primaryKey(),
  /** UTC timestamp (ms) for the start of the slot */
  startTime: bigint("startTime", { mode: "number" }).notNull(),
  /** Duration in minutes */
  durationMinutes: int("durationMinutes").notNull().default(30),
  /** Whether this slot is available for booking */
  isAvailable: boolean("isAvailable").notNull().default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type TimeSlot = typeof timeSlots.$inferSelect;
export type InsertTimeSlot = typeof timeSlots.$inferInsert;

/**
 * Appointments — booked by clients from available time slots.
 */
export const appointments = mysqlTable("appointments", {
  id: int("id").autoincrement().primaryKey(),
  timeSlotId: int("timeSlotId").notNull(),
  name: varchar("name", { length: 200 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 30 }),
  service: varchar("service", { length: 100 }),
  message: text("message"),
  status: mysqlEnum("status", ["confirmed", "cancelled", "completed"]).default("confirmed").notNull(),
  /** Whether a 24h reminder notification was sent */
  reminderSent: boolean("reminderSent").notNull().default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Appointment = typeof appointments.$inferSelect;
export type InsertAppointment = typeof appointments.$inferInsert;

/**
 * Client cases — for tracking the progress of each client's process.
 * A case can be linked to an inquiry or created independently.
 */
export const cases = mysqlTable("cases", {
  id: int("id").autoincrement().primaryKey(),
  /** Client name */
  clientName: varchar("clientName", { length: 200 }).notNull(),
  /** Client email */
  clientEmail: varchar("clientEmail", { length: 320 }).notNull(),
  /** Client phone */
  clientPhone: varchar("clientPhone", { length: 30 }),
  /** Service type */
  service: varchar("service", { length: 100 }).notNull(),
  /** Brief description of the case */
  description: text("description"),
  /** Current status of the case */
  status: mysqlEnum("status", [
    "initial_consultation",
    "documents_pending",
    "in_progress",
    "under_review",
    "completed",
    "closed",
  ]).default("initial_consultation").notNull(),
  /** Priority level */
  priority: mysqlEnum("priority", ["low", "medium", "high"]).default("medium").notNull(),
  /** Internal notes (admin only) */
  notes: text("notes"),
  /** Link to the original inquiry if any */
  inquiryId: int("inquiryId"),
  /** Heartbeat task UID for scheduled reminders */
  scheduleCronTaskUid: varchar("scheduleCronTaskUid", { length: 65 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Case = typeof cases.$inferSelect;
export type InsertCase = typeof cases.$inferInsert;

/**
 * Case activity log — tracks all changes and notes on a case.
 */
export const caseActivities = mysqlTable("case_activities", {
  id: int("id").autoincrement().primaryKey(),
  caseId: int("caseId").notNull(),
  /** Type of activity */
  type: mysqlEnum("type", ["status_change", "note", "document_request", "follow_up"]).notNull(),
  /** Description of the activity */
  content: text("content").notNull(),
  /** Previous status (for status_change type) */
  previousStatus: varchar("previousStatus", { length: 50 }),
  /** New status (for status_change type) */
  newStatus: varchar("newStatus", { length: 50 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type CaseActivity = typeof caseActivities.$inferSelect;
export type InsertCaseActivity = typeof caseActivities.$inferInsert;

/**
 * Client reviews/testimonials — submitted by clients after case completion.
 */
export const reviews = mysqlTable("reviews", {
  id: int("id").autoincrement().primaryKey(),
  /** Client name */
  clientName: varchar("clientName", { length: 200 }).notNull(),
  /** Client email */
  clientEmail: varchar("clientEmail", { length: 320 }).notNull(),
  /** Rating from 1 to 5 */
  rating: int("rating").notNull(),
  /** Review title */
  title: varchar("title", { length: 200 }).notNull(),
  /** Review content */
  content: text("content").notNull(),
  /** Service type (e.g., "Migratorio USCIS", "Extranjería España") */
  service: varchar("service", { length: 100 }),
  /** Whether the review is approved and visible publicly */
  approved: boolean("approved").default(false).notNull(),
  /** Link to the case if any */
  caseId: int("caseId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Review = typeof reviews.$inferSelect;
export type InsertReview = typeof reviews.$inferInsert;

/**
 * Paid consultation bookings — clients pay $50 for 30-minute consultations
 */
export const paidConsultations = mysqlTable("paid_consultations", {
  id: int("id").autoincrement().primaryKey(),
  /** Client name */
  clientName: varchar("clientName", { length: 200 }).notNull(),
  /** Client email */
  clientEmail: varchar("clientEmail", { length: 320 }).notNull(),
  /** Service selected for the consultation */
  service: varchar("service", { length: 100 }).notNull(),
  /** UTC timestamp (ms) for the consultation start */
  consultationTime: bigint("consultationTime", { mode: "number" }).notNull(),
  /** Duration in minutes (default 30) */
  durationMinutes: int("durationMinutes").notNull().default(30),
  /** Payment amount in cents ($50 = 5000 cents) */
  amountCents: int("amountCents").notNull().default(5000),
  /** Stripe Payment Intent ID */
  stripePaymentIntentId: varchar("stripePaymentIntentId", { length: 255 }).notNull().unique(),
  /** Payment status: pending, succeeded, failed */
  paymentStatus: mysqlEnum("paymentStatus", ["pending", "succeeded", "failed"]).default("pending").notNull(),
  /** Notes from client */
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type PaidConsultation = typeof paidConsultations.$inferSelect;
export type InsertPaidConsultation = typeof paidConsultations.$inferInsert;


/**
 * Operating hours — admin configures available hours per day of week
 */
export const operatingHours = mysqlTable("operating_hours", {
  id: int("id").autoincrement().primaryKey(),
  /** Day of week: 0 = Sunday, 1 = Monday, ..., 6 = Saturday */
  dayOfWeek: int("dayOfWeek").notNull(),
  /** Start time in HH:MM format (e.g., "09:00") */
  startTime: varchar("startTime", { length: 5 }).notNull(),
  /** End time in HH:MM format (e.g., "17:00") */
  endTime: varchar("endTime", { length: 5 }).notNull(),
  /** Whether this day is active */
  isActive: boolean("isActive").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type OperatingHours = typeof operatingHours.$inferSelect;
export type InsertOperatingHours = typeof operatingHours.$inferInsert;

/**
 * Blocked dates — admin can block specific dates (holidays, vacations, etc.)
 */
export const blockedDates = mysqlTable("blocked_dates", {
  id: int("id").autoincrement().primaryKey(),
  /** Date in YYYY-MM-DD format */
  date: varchar("date", { length: 10 }).notNull().unique(),
  /** Reason for blocking (e.g., "Holiday", "Vacation") */
  reason: varchar("reason", { length: 200 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type BlockedDate = typeof blockedDates.$inferSelect;
export type InsertBlockedDate = typeof blockedDates.$inferInsert;

/**
 * Singleton state for automated site health and SEO monitoring.
 * The fingerprint fields prevent repeated alerts for the same incident.
 */
export const siteMonitorStatus = mysqlTable("site_monitor_status", {
  id: int("id").autoincrement().primaryKey(),
  scope: varchar("scope", { length: 64 }).notNull().unique(),
  status: mysqlEnum("status", ["healthy", "degraded", "down"]).default("healthy").notNull(),
  fingerprint: varchar("fingerprint", { length: 64 }),
  lastAlertedFingerprint: varchar("lastAlertedFingerprint", { length: 64 }),
  score: int("score").default(100).notNull(),
  details: text("details"),
  lastCheckedAt: timestamp("lastCheckedAt"),
  lastAlertedAt: timestamp("lastAlertedAt"),
  lastReportedAt: timestamp("lastReportedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SiteMonitorStatus = typeof siteMonitorStatus.$inferSelect;
export type InsertSiteMonitorStatus = typeof siteMonitorStatus.$inferInsert;

/**
 * Private signing access links for Cuban passport document workflows.
 * Raw tokens and access codes are never stored; only keyed hashes persist.
 */
export const signingAccesses = mysqlTable("signing_accesses", {
  id: varchar("id", { length: 36 }).primaryKey(),
  tokenHash: varchar("tokenHash", { length: 64 }).notNull().unique(),
  tokenEncrypted: text("tokenEncrypted").notNull(),
  accessCodeHash: varchar("accessCodeHash", { length: 64 }).notNull().unique(),
  accessCodeEncrypted: text("accessCodeEncrypted").notNull(),
  destinationUrl: text("destinationUrl").notNull(),
  status: mysqlEnum("status", ["active", "expired", "revoked"]).default("active").notNull(),
  expiresAt: timestamp("expiresAt"),
  /** Optional rolling window that starts when the private link is opened for the first time. */
  accessWindowMinutes: int("accessWindowMinutes"),
  firstOpenedAt: timestamp("firstOpenedAt"),
  createdBy: int("createdBy").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SigningAccess = typeof signingAccesses.$inferSelect;
export type InsertSigningAccess = typeof signingAccesses.$inferInsert;
