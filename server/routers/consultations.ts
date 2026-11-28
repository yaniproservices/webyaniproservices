import { router, publicProcedure, protectedProcedure } from "../_core/trpc";
import { z } from "zod";
import { stripe, CONSULTATION_PRICE_CENTS, CONSULTATION_DURATION_MINUTES, CONSULTATION_SERVICES } from "../_core/stripe";
import { getDb } from "../db";
import { paidConsultations } from "../../drizzle/schema";
import { eq, desc } from "drizzle-orm";

export const consultationsRouter = router({
  /**
   * Get available services for consultation booking
   */
  getServices: publicProcedure.query(async () => {
    return CONSULTATION_SERVICES;
  }),

  /**
   * Create a Stripe checkout session for a paid consultation
   * Returns the checkout URL
   */
  createCheckoutSession: publicProcedure
    .input(
      z.object({
        clientName: z.string().min(2).max(200),
        clientEmail: z.string().email().max(320),
        service: z.string().min(1).max(100),
        consultationTime: z.number().int().positive(),
        notes: z.string().max(1000).optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        // Create Stripe checkout session
        const session = await stripe.checkout.sessions.create({
          payment_method_types: ["card"],
          line_items: [
            {
              price_data: {
                currency: "usd",
                product_data: {
                  name: `Consulta - ${input.service}`,
                  description: `Consulta de 30 minutos sobre ${input.service}`,
                },
                unit_amount: CONSULTATION_PRICE_CENTS,
              },
              quantity: 1,
            },
          ],
          mode: "payment",
          customer_email: input.clientEmail,
          success_url: `${ctx.req.headers.origin}/consulta-confirmada?session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${ctx.req.headers.origin}/agendar-cita`,
          metadata: {
            clientName: input.clientName,
            clientEmail: input.clientEmail,
            service: input.service,
            consultationTime: input.consultationTime.toString(),
            durationMinutes: CONSULTATION_DURATION_MINUTES.toString(),
            notes: input.notes || "",
          },
        });

        return {
          checkoutUrl: session.url,
          sessionId: session.id,
        };
      } catch (error) {
        console.error("[Consultations] Error creating checkout session:", error);
        throw new Error("Failed to create checkout session");
      }
    }),

  /**
   * Get consultation details by session ID (for confirmation page)
   */
  getBySessionId: publicProcedure
    .input(z.object({ sessionId: z.string() }))
    .query(async ({ input }) => {
      try {
        const session = await stripe.checkout.sessions.retrieve(input.sessionId);
        return {
          id: session.id,
          paymentStatus: session.payment_status,
          metadata: session.metadata,
          amountTotal: session.amount_total,
        };
      } catch (error) {
        console.error("[Consultations] Error retrieving session:", error);
        throw new Error("Failed to retrieve consultation session");
      }
    }),

  /**
   * Get all paid consultations (admin only)
   */
  listAll: protectedProcedure.query(async ({ ctx }) => {
    if (ctx.user.role !== "admin") {
      throw new Error("Unauthorized");
    }

    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const consultations = await db
      .select()
      .from(paidConsultations)
      .orderBy(desc(paidConsultations.consultationTime));

    return consultations;
  }),

  /**
   * Get paid consultations by status (admin only)
   */
  listByStatus: protectedProcedure
    .input(z.object({ status: z.enum(["pending", "succeeded", "failed"]) }))
    .query(async ({ input, ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new Error("Unauthorized");
      }

      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const consultations = await db
        .select()
        .from(paidConsultations)
        .where(eq(paidConsultations.paymentStatus, input.status))
        .orderBy(desc(paidConsultations.consultationTime));

      return consultations;
    }),
});
