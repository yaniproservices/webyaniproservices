import { COOKIE_NAME } from "@shared/const";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { notifyOwner } from "./_core/notification";
import {
  sendAppointmentConfirmationEmail,
  sendCaseStatusUpdateEmail,
  sendContactConfirmationEmail,
  sendContactOwnerNotificationEmail,
} from "./_core/email";
import { systemRouter } from "./_core/systemRouter";
import { statisticsRouter } from "./routers/statistics";
import { reviewsRouter } from "./routers/reviews";
import { consultationsRouter } from "./routers/consultations";
import { schedulesRouter } from "./routers/schedules";
import { signingRouter } from "./routers/signing";
import { adminProcedure, publicProcedure, router } from "./_core/trpc";
import {
  addCaseActivity,
  createAppointment,
  createCase,
  createInquiry,
  createTimeSlots,
  deleteCase,
  deleteTimeSlot,
  getAllSlots,
  getAppointmentById,
  getAvailableSlots,
  getCaseActivities,
  getCaseById,
  getInquiryById,
  listAppointmentsWithSlots,
  listCases,
  listInquiries,
  updateAppointmentStatus,
  updateCase,
  updateCaseStatus,
  updateInquiryStatus,
} from "./db";

export const appRouter = router({
  system: systemRouter,
  statistics: statisticsRouter,
  reviews: reviewsRouter,
  consultations: consultationsRouter,
  schedules: schedulesRouter,
  signing: signingRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // ─── CONTACT / INQUIRIES ──────────────────────────────────────────────────
  contact: router({
    /** Public: submit a contact inquiry */
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(2).max(200),
          email: z.string().email().max(320),
          phone: z.string().max(30).optional(),
          service: z.string().max(100).optional(),
          message: z.string().min(10).max(5000),
        })
      )
      .mutation(async ({ input }) => {
        await createInquiry({
          name: input.name,
          email: input.email,
          phone: input.phone || null,
          service: input.service || null,
          message: input.message,
        });

        // Send all notifications in parallel to reduce form response time.
        const [notified, emailSent, officeEmailSent] = await Promise.all([
          notifyOwner({
            title: `Nueva consulta de ${input.name}`,
            content: `Servicio: ${input.service || "General"}\nEmail: ${input.email}\nTeléfono: ${input.phone || "No proporcionado"}\n\nMensaje:\n${input.message}`,
          }).catch((error) => {
            console.warn("[Contact] Owner notification failed:", error);
            return false;
          }),
          sendContactConfirmationEmail(
            input.name,
            input.email,
            input.service || "Consulta General",
            input.message,
          ),
          sendContactOwnerNotificationEmail(
            input.name,
            input.email,
            input.phone || "No proporcionado",
            input.service || "Consulta General",
            input.message,
          ),
        ]);

        if (!notified) {
          console.warn("[Contact] Owner notification failed for inquiry from:", input.email);
        }

        if (!emailSent) {
          console.warn("[Contact] Confirmation email failed for:", input.email);
        }

        if (!officeEmailSent) {
          console.warn("[Contact] Office email failed for inquiry from:", input.email);
        }

        return { success: true, notified, emailSent, officeEmailSent };
      }),
  }),

  // ─── ADMIN: MANAGEMENT ────────────────────────────────────────────────────
  admin: router({
    /** List all inquiries */
    listInquiries: adminProcedure.query(async () => {
      return listInquiries();
    }),

    /** Get a single inquiry by ID */
    getInquiry: adminProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const inquiry = await getInquiryById(input.id);
        if (!inquiry) {
          throw new TRPCError({ code: "NOT_FOUND", message: "Consulta no encontrada" });
        }
        return inquiry;
      }),

    /** Update inquiry status */
    updateInquiryStatus: adminProcedure
      .input(
        z.object({
          id: z.number(),
          status: z.enum(["new", "read", "replied", "archived"]),
          notes: z.string().max(5000).optional(),
        })
      )
      .mutation(async ({ input }) => {
        await updateInquiryStatus(input.id, input.status, input.notes);
        return { success: true };
      }),

    /** List all appointments with time slot info */
    listAppointments: adminProcedure.query(async () => {
      return listAppointmentsWithSlots();
    }),

    /** Get a single appointment by ID */
    getAppointment: adminProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const appointment = await getAppointmentById(input.id);
        if (!appointment) {
          throw new TRPCError({ code: "NOT_FOUND", message: "Cita no encontrada" });
        }
        return appointment;
      }),

    /** Update appointment status */
    updateAppointmentStatus: adminProcedure
      .input(
        z.object({
          id: z.number(),
          status: z.enum(["confirmed", "cancelled", "completed"]),
        })
      )
      .mutation(async ({ input }) => {
        await updateAppointmentStatus(input.id, input.status);
        return { success: true };
      }),

    /** Create time slots (batch) */
    createTimeSlots: adminProcedure
      .input(
        z.object({
          slots: z.array(
            z.object({
              startTime: z.number(),
              durationMinutes: z.number().min(15).max(120).default(30),
            })
          ),
        })
      )
      .mutation(async ({ input }) => {
        // Validate all slots are in the future
        const now = Date.now();
        const invalidSlots = input.slots.filter((s) => s.startTime <= now);
        if (invalidSlots.length > 0) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "No se pueden crear horarios en el pasado.",
          });
        }

        await createTimeSlots(
          input.slots.map((s) => ({
            startTime: s.startTime,
            durationMinutes: s.durationMinutes,
          }))
        );
        return { success: true };
      }),

    /** Get all slots for a date range (admin view) */
    getSlots: adminProcedure
      .input(
        z.object({
          from: z.number(),
          to: z.number(),
        })
      )
      .query(async ({ input }) => {
        return getAllSlots(input.from, input.to);
      }),

    /** Delete a time slot */
    deleteTimeSlot: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await deleteTimeSlot(input.id);
        return { success: true };
      }),

    // ─── CASES / SEGUIMIENTO ──────────────────────────────────────────────
    /** List all cases */
    listCases: adminProcedure.query(async () => {
      return listCases();
    }),

    /** Get a single case by ID */
    getCase: adminProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const caseItem = await getCaseById(input.id);
        if (!caseItem) {
          throw new TRPCError({ code: "NOT_FOUND", message: "Caso no encontrado" });
        }
        return caseItem;
      }),

    /** Create a new case */
    createCase: adminProcedure
      .input(
        z.object({
          clientName: z.string().min(2).max(200),
          clientEmail: z.string().email().max(320),
          clientPhone: z.string().max(30).optional(),
          service: z.string().min(1).max(100),
          description: z.string().max(5000).optional(),
          status: z
            .enum([
              "initial_consultation",
              "documents_pending",
              "in_progress",
              "under_review",
              "completed",
              "closed",
            ])
            .optional(),
          priority: z.enum(["low", "medium", "high"]).optional(),
          notes: z.string().max(5000).optional(),
          inquiryId: z.number().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const caseId = await createCase({
          clientName: input.clientName,
          clientEmail: input.clientEmail,
          clientPhone: input.clientPhone || null,
          service: input.service,
          description: input.description || null,
          status: input.status || "initial_consultation",
          priority: input.priority || "medium",
          notes: input.notes || null,
          inquiryId: input.inquiryId || null,
        });
        return { success: true, caseId };
      }),

    /** Update case details */
    updateCase: adminProcedure
      .input(
        z.object({
          id: z.number(),
          clientName: z.string().min(2).max(200).optional(),
          clientEmail: z.string().email().max(320).optional(),
          clientPhone: z.string().max(30).optional(),
          service: z.string().min(1).max(100).optional(),
          description: z.string().max(5000).optional(),
          priority: z.enum(["low", "medium", "high"]).optional(),
          notes: z.string().max(5000).optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        const caseItem = await getCaseById(id);
        if (!caseItem) {
          throw new TRPCError({ code: "NOT_FOUND", message: "Caso no encontrado" });
        }
        await updateCase(id, data as any);
        return { success: true };
      }),

    /** Update case status (with activity log) */
    updateCaseStatus: adminProcedure
      .input(
        z.object({
          id: z.number(),
          status: z.enum([
            "initial_consultation",
            "documents_pending",
            "in_progress",
            "under_review",
            "completed",
            "closed",
          ]),
          notifyClient: z.boolean().optional(),
          notes: z.string().max(500).optional(),
        })
      )
      .mutation(async ({ input }) => {
        const caseItem = await getCaseById(input.id);
        if (!caseItem) {
          throw new TRPCError({ code: "NOT_FOUND", message: "Caso no encontrado" });
        }
        if (caseItem.status === input.status) {
          return { success: true, message: "Sin cambios" };
        }
        await updateCaseStatus(input.id, input.status, caseItem.status);

        // Send email notification to client if requested
        if (input.notifyClient) {
          const emailSent = await sendCaseStatusUpdateEmail(
            caseItem.clientName,
            caseItem.clientEmail,
            input.id,
            input.status,
            input.notes
          );
          if (!emailSent) {
            console.warn("[Cases] Status update email failed for:", caseItem.clientEmail);
          }
        }

        return { success: true };
      }),

    /** Add activity to a case */
    addCaseActivity: adminProcedure
      .input(
        z.object({
          caseId: z.number(),
          type: z.enum(["note", "document_request", "follow_up"]),
          content: z.string().min(1).max(5000),
        })
      )
      .mutation(async ({ input }) => {
        const caseItem = await getCaseById(input.caseId);
        if (!caseItem) {
          throw new TRPCError({ code: "NOT_FOUND", message: "Caso no encontrado" });
        }
        await addCaseActivity({
          caseId: input.caseId,
          type: input.type,
          content: input.content,
        });
        return { success: true };
      }),

    /** Get case activities */
    getCaseActivities: adminProcedure
      .input(z.object({ caseId: z.number() }))
      .query(async ({ input }) => {
        return getCaseActivities(input.caseId);
      }),

    /** Delete a case */
    deleteCase: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await deleteCase(input.id);
        return { success: true };
      }),

    /** Create case from an existing inquiry */
    createCaseFromInquiry: adminProcedure
      .input(z.object({ inquiryId: z.number() }))
      .mutation(async ({ input }) => {
        const inquiry = await getInquiryById(input.inquiryId);
        if (!inquiry) {
          throw new TRPCError({ code: "NOT_FOUND", message: "Consulta no encontrada" });
        }
        const caseId = await createCase({
          clientName: inquiry.name,
          clientEmail: inquiry.email,
          clientPhone: inquiry.phone || null,
          service: inquiry.service || "General",
          description: inquiry.message,
          inquiryId: inquiry.id,
        });
        return { success: true, caseId };
      }),
  }),

  // ─── PUBLIC: APPOINTMENTS ─────────────────────────────────────────────────
  appointments: router({
    /** Get available time slots for a date range */
    getAvailable: publicProcedure
      .input(
        z.object({
          from: z.number(),
          to: z.number(),
        })
      )
      .query(async ({ input }) => {
        // Only return future slots
        const effectiveFrom = Math.max(input.from, Date.now());
        return getAvailableSlots(effectiveFrom, input.to);
      }),

    /** Book an appointment */
    book: publicProcedure
      .input(
        z.object({
          timeSlotId: z.number(),
          name: z.string().min(2).max(200),
          email: z.string().email().max(320),
          phone: z.string().max(30).optional(),
          service: z.string().max(100).optional(),
          message: z.string().max(2000).optional(),
        })
      )
      .mutation(async ({ input }) => {
        // Verify slot is still available and in the future
        const now = Date.now();
        const farFuture = now + 365 * 24 * 60 * 60 * 1000;
        const availableSlots = await getAvailableSlots(now, farFuture);
        const slot = availableSlots.find((s) => s.id === input.timeSlotId);

        if (!slot) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message:
              "El horario seleccionado ya no está disponible o ya pasó. Por favor, elige otro.",
          });
        }

        await createAppointment({
          timeSlotId: input.timeSlotId,
          name: input.name,
          email: input.email,
          phone: input.phone || null,
          service: input.service || null,
          message: input.message || null,
        });

        // Notify owner
        const slotDate = new Date(slot.startTime);
        const notified = await notifyOwner({
          title: `Nueva cita agendada: ${input.name}`,
          content: `Fecha: ${slotDate.toLocaleString("es-US", { timeZone: "America/Chicago" })}\nServicio: ${input.service || "General"}\nEmail: ${input.email}\nTeléfono: ${input.phone || "No proporcionado"}\n\nNota:\n${input.message || "Sin mensaje adicional"}`,
        });

        if (!notified) {
          console.warn("[Appointments] Owner notification failed for booking from:", input.email);
        }

        // Send confirmation email to client
        const emailSent = await sendAppointmentConfirmationEmail(
          input.name,
          input.email,
          slotDate,
          input.service || "Consulta General"
        );

        if (!emailSent) {
          console.warn("[Appointments] Confirmation email failed for:", input.email);
        }

        return { success: true };
      }),

    /** Cancel an appointment (public — by appointment ID and email for verification) */
    cancel: publicProcedure
      .input(
        z.object({
          id: z.number(),
          email: z.string().email(),
        })
      )
      .mutation(async ({ input }) => {
        const appointment = await getAppointmentById(input.id);

        if (!appointment) {
          throw new TRPCError({ code: "NOT_FOUND", message: "Cita no encontrada." });
        }

        if (appointment.email !== input.email) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "El email no coincide con la cita registrada.",
          });
        }

        if (appointment.status === "cancelled") {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "Esta cita ya fue cancelada.",
          });
        }

        await updateAppointmentStatus(input.id, "cancelled");
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
