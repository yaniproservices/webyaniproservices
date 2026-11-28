import { eq, desc, and, gte, lte, gt, isNotNull, sql, asc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  inquiries,
  InsertInquiry,
  timeSlots,
  InsertTimeSlot,
  appointments,
  InsertAppointment,
  cases,
  InsertCase,
  caseActivities,
  InsertCaseActivity,
  reviews,
  InsertReview,
  operatingHours,
  InsertOperatingHours,
  blockedDates,
  InsertBlockedDate,
  siteMonitorStatus,
  InsertSiteMonitorStatus,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ─── USER HELPERS ───────────────────────────────────────────────────────────

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db
    .select()
    .from(users)
    .where(eq(users.openId, openId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ─── INQUIRY HELPERS ────────────────────────────────────────────────────────

export async function createInquiry(data: InsertInquiry) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(inquiries).values(data);
}

export async function listInquiries() {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(inquiries).orderBy(desc(inquiries.createdAt));
}

export async function getInquiryById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(inquiries)
    .where(eq(inquiries.id, id))
    .limit(1);
  return result[0];
}

export async function updateInquiryStatus(
  id: number,
  status: "new" | "read" | "replied" | "archived",
  notes?: string
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const updateData: Record<string, unknown> = { status };
  if (notes !== undefined) updateData.notes = notes;

  await db.update(inquiries).set(updateData).where(eq(inquiries.id, id));
}

// ─── TIME SLOT HELPERS ──────────────────────────────────────────────────────

export async function createTimeSlots(slots: InsertTimeSlot[]) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(timeSlots).values(slots);
}

export async function getAvailableSlots(fromMs: number, toMs: number) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(timeSlots)
    .where(
      and(
        eq(timeSlots.isAvailable, true),
        gte(timeSlots.startTime, fromMs),
        lte(timeSlots.startTime, toMs)
      )
    )
    .orderBy(timeSlots.startTime);
}

export async function getAllSlots(fromMs: number, toMs: number) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(timeSlots)
    .where(and(gte(timeSlots.startTime, fromMs), lte(timeSlots.startTime, toMs)))
    .orderBy(timeSlots.startTime);
}

export async function deleteTimeSlot(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(timeSlots).where(eq(timeSlots.id, id));
}

// ─── APPOINTMENT HELPERS ────────────────────────────────────────────────────

export async function createAppointment(data: InsertAppointment) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Mark the time slot as unavailable
  await db
    .update(timeSlots)
    .set({ isAvailable: false })
    .where(eq(timeSlots.id, data.timeSlotId));

  // Create the appointment
  await db.insert(appointments).values(data);
}

export async function listAppointments() {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(appointments).orderBy(desc(appointments.createdAt));
}

export async function getAppointmentById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(appointments)
    .where(eq(appointments.id, id))
    .limit(1);
  return result[0];
}

export async function updateAppointmentStatus(
  id: number,
  status: "confirmed" | "cancelled" | "completed"
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .update(appointments)
    .set({ status })
    .where(eq(appointments.id, id));

  // If cancelled, make the time slot available again
  if (status === "cancelled") {
    const appointment = await getAppointmentById(id);
    if (appointment) {
      await db
        .update(timeSlots)
        .set({ isAvailable: true })
        .where(eq(timeSlots.id, appointment.timeSlotId));
    }
  }
}

export async function getAppointmentWithSlot(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select({
      appointment: appointments,
      timeSlot: timeSlots,
    })
    .from(appointments)
    .innerJoin(timeSlots, eq(appointments.timeSlotId, timeSlots.id))
    .where(eq(appointments.id, id))
    .limit(1);

  return result[0];
}

export async function listAppointmentsWithSlots() {
  const db = await getDb();
  if (!db) return [];

  return db
    .select({
      appointment: appointments,
      timeSlot: timeSlots,
    })
    .from(appointments)
    .innerJoin(timeSlots, eq(appointments.timeSlotId, timeSlots.id))
    .orderBy(desc(timeSlots.startTime));
}

/**
 * Get appointments that need a 24h reminder.
 * Finds confirmed appointments where:
 * - startTime is within the next 24-26 hours (window for cron tolerance)
 * - reminderSent is false
 */
export async function getAppointmentsNeedingReminder() {
  const db = await getDb();
  if (!db) return [];

  const now = Date.now();
  const in24h = now + 24 * 60 * 60 * 1000;
  const in26h = now + 26 * 60 * 60 * 1000; // 2h window for cron tolerance

  const result = await db
    .select({
      appointment: appointments,
      timeSlot: timeSlots,
    })
    .from(appointments)
    .innerJoin(timeSlots, eq(appointments.timeSlotId, timeSlots.id))
    .where(
      and(
        eq(appointments.status, "confirmed"),
        eq(appointments.reminderSent, false),
        gte(timeSlots.startTime, in24h),
        lte(timeSlots.startTime, in26h)
      )
    );

  return result;
}

export async function markReminderSent(appointmentId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .update(appointments)
    .set({ reminderSent: true })
    .where(eq(appointments.id, appointmentId));
}

// ─── CASE HELPERS ───────────────────────────────────────────────────────────

export async function createCase(data: InsertCase) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(cases).values(data);
  const insertId = result[0].insertId;

  // Create initial activity log
  await db.insert(caseActivities).values({
    caseId: insertId,
    type: "status_change",
    content: "Caso creado",
    newStatus: data.status || "initial_consultation",
  });

  return insertId;
}

export async function listCases() {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(cases).orderBy(desc(cases.updatedAt));
}

export async function getCaseById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(cases)
    .where(eq(cases.id, id))
    .limit(1);
  return result[0];
}

export async function updateCase(
  id: number,
  data: Partial<InsertCase>
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(cases).set(data).where(eq(cases.id, id));
}

export async function updateCaseStatus(
  id: number,
  newStatus: string,
  previousStatus: string
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(cases).set({ status: newStatus as any }).where(eq(cases.id, id));

  // Log the status change
  await db.insert(caseActivities).values({
    caseId: id,
    type: "status_change",
    content: `Estado cambiado de "${previousStatus}" a "${newStatus}"`,
    previousStatus,
    newStatus,
  });
}

export async function addCaseActivity(data: InsertCaseActivity) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(caseActivities).values(data);
}

export async function getCaseActivities(caseId: number) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(caseActivities)
    .where(eq(caseActivities.caseId, caseId))
    .orderBy(desc(caseActivities.createdAt));
}

export async function deleteCase(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Delete activities first
  await db.delete(caseActivities).where(eq(caseActivities.caseId, id));
  // Delete the case
  await db.delete(cases).where(eq(cases.id, id));
}

// ─── STATISTICS HELPERS ─────────────────────────────────────────────────────

export async function getInquiriesStats() {
  const db = await getDb();
  if (!db) return { total: 0, byStatus: {}, recentCount: 0 };

  const all = await db.select().from(inquiries);
  const recent = await db
    .select()
    .from(inquiries)
    .where(gt(inquiries.createdAt, new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)));

  const byStatus: Record<string, number> = {};
  all.forEach((inq) => {
    byStatus[inq.status] = (byStatus[inq.status] || 0) + 1;
  });

  return {
    total: all.length,
    byStatus,
    recentCount: recent.length,
  };
}

export async function getAppointmentsStats() {
  const db = await getDb();
  if (!db) return { total: 0, byStatus: {}, upcomingCount: 0 };

  const all = await db
    .select()
    .from(appointments)
    .innerJoin(timeSlots, eq(appointments.timeSlotId, timeSlots.id));

  const upcoming = all.filter(({ time_slots }) => time_slots.startTime > Date.now());

  const byStatus: Record<string, number> = {};
  all.forEach(({ appointments: apt }) => {
    byStatus[apt.status] = (byStatus[apt.status] || 0) + 1;
  });

  return {
    total: all.length,
    byStatus,
    upcomingCount: upcoming.length,
  };
}

export async function getCasesStats() {
  const db = await getDb();
  if (!db) return { total: 0, byStatus: {}, byPriority: {} };

  const all = await db.select().from(cases);

  const byStatus: Record<string, number> = {};
  const byPriority: Record<string, number> = {};

  all.forEach((caseItem) => {
    byStatus[caseItem.status] = (byStatus[caseItem.status] || 0) + 1;
    byPriority[caseItem.priority] = (byPriority[caseItem.priority] || 0) + 1;
  });

  return {
    total: all.length,
    byStatus,
    byPriority,
  };
}

export async function getConversionMetrics() {
  const db = await getDb();
  if (!db) return { inquiriesToCases: 0, conversionRate: 0 };

  const totalInquiries = await db.select().from(inquiries);
  const casesWithInquiry = await db
    .select()
    .from(cases)
    .where(isNotNull(cases.inquiryId));

  const conversionRate =
    totalInquiries.length > 0
      ? Math.round((casesWithInquiry.length / totalInquiries.length) * 100)
      : 0;

  return {
    inquiriesToCases: casesWithInquiry.length,
    conversionRate,
  };
}

export async function getAverageResolutionTime() {
  const db = await getDb();
  if (!db) return 0;

  const completedCases = await db
    .select()
    .from(cases)
    .where(eq(cases.status, "completed"));

  if (completedCases.length === 0) return 0;

  const totalTime = completedCases.reduce((sum, caseItem) => {
    const duration = caseItem.updatedAt.getTime() - caseItem.createdAt.getTime();
    return sum + duration;
  }, 0);

  const avgMs = totalTime / completedCases.length;
  const avgDays = Math.round(avgMs / (24 * 60 * 60 * 1000));

  return avgDays;
}

// ─── REVIEWS HELPERS ────────────────────────────────────────────────────────

export async function createReview(data: InsertReview) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(reviews).values(data);
}

export async function getReviewById(id: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(reviews).where(eq(reviews.id, id));
  return result[0] || null;
}

export async function listApprovedReviews() {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(reviews)
    .where(eq(reviews.approved, true))
    .orderBy(desc(reviews.createdAt));
}

export async function listAllReviews() {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(reviews).orderBy(desc(reviews.createdAt));
}

export async function listPendingReviews() {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(reviews)
    .where(eq(reviews.approved, false))
    .orderBy(desc(reviews.createdAt));
}

export async function approveReview(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(reviews).set({ approved: true }).where(eq(reviews.id, id));
}

export async function rejectReview(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(reviews).where(eq(reviews.id, id));
}

export async function updateReview(id: number, data: Partial<InsertReview>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(reviews).set(data).where(eq(reviews.id, id));
}

export async function getReviewsByService(service: string) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(reviews)
    .where(and(eq(reviews.service, service), eq(reviews.approved, true)))
    .orderBy(desc(reviews.createdAt));
}

export async function getAverageRating() {
  const db = await getDb();
  if (!db) return 0;

  const result = await db
    .select({ avg: sql`AVG(${reviews.rating})` })
    .from(reviews)
    .where(eq(reviews.approved, true));

  return result[0]?.avg ? Math.round(Number(result[0].avg) * 10) / 10 : 0;
}


// ─── OPERATING HOURS HELPERS ────────────────────────────────────────────────

export async function getOperatingHours() {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(operatingHours)
    .orderBy(asc(operatingHours.dayOfWeek));
}

export async function getOperatingHoursByDay(dayOfWeek: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(operatingHours)
    .where(eq(operatingHours.dayOfWeek, dayOfWeek))
    .limit(1);
  return result[0];
}

export async function createOperatingHours(data: InsertOperatingHours) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(operatingHours).values(data);
}

export async function updateOperatingHours(id: number, data: Partial<InsertOperatingHours>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .update(operatingHours)
    .set(data)
    .where(eq(operatingHours.id, id));
}

export async function deleteOperatingHours(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(operatingHours).where(eq(operatingHours.id, id));
}

// ─── BLOCKED DATES HELPERS ──────────────────────────────────────────────────

export async function getBlockedDates() {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(blockedDates)
    .orderBy(asc(blockedDates.date));
}

export async function getBlockedDatesByRange(startDate: string, endDate: string) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(blockedDates)
    .where(and(gte(blockedDates.date, startDate), lte(blockedDates.date, endDate)))
    .orderBy(asc(blockedDates.date));
}

export async function isDateBlocked(date: string) {
  const db = await getDb();
  if (!db) return false;

  const result = await db
    .select()
    .from(blockedDates)
    .where(eq(blockedDates.date, date))
    .limit(1);
  return result.length > 0;
}

export async function createBlockedDate(data: InsertBlockedDate) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(blockedDates).values(data);
}

export async function deleteBlockedDate(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(blockedDates).where(eq(blockedDates.id, id));
}

// ─── SITE MONITORING HELPERS ────────────────────────────────────────────────

export async function getSiteMonitorStatus(scope = "production") {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(siteMonitorStatus)
    .where(eq(siteMonitorStatus.scope, scope))
    .limit(1);

  return result[0];
}

export async function upsertSiteMonitorStatus(data: InsertSiteMonitorStatus) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .insert(siteMonitorStatus)
    .values(data)
    .onDuplicateKeyUpdate({
      set: {
        status: data.status,
        fingerprint: data.fingerprint,
        lastAlertedFingerprint: data.lastAlertedFingerprint,
        score: data.score,
        details: data.details,
        lastCheckedAt: data.lastCheckedAt,
        lastAlertedAt: data.lastAlertedAt,
        lastReportedAt: data.lastReportedAt,
        updatedAt: new Date(),
      },
    });
}
