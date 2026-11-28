import { router, publicProcedure, adminProcedure } from "../_core/trpc";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import {
  createReview,
  getReviewById,
  listApprovedReviews,
  listAllReviews,
  listPendingReviews,
  approveReview,
  rejectReview,
  getReviewsByService,
  getAverageRating,
} from "../db";
import { notifyOwner } from "../_core/notification";

export const reviewsRouter = router({
  /** Submit a new review (public) */
  submit: publicProcedure
    .input(
      z.object({
        clientName: z.string().min(2).max(200),
        clientEmail: z.string().email().max(320),
        rating: z.number().int().min(1).max(5),
        title: z.string().min(3).max(200),
        content: z.string().min(10).max(2000),
        service: z.string().max(100).optional(),
        caseId: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      await createReview({
        clientName: input.clientName,
        clientEmail: input.clientEmail,
        rating: input.rating,
        title: input.title,
        content: input.content,
        service: input.service || null,
        caseId: input.caseId || null,
        approved: false,
      });

      // Notify owner of new review
      await notifyOwner({
        title: `⭐ Nueva reseña de ${input.clientName}`,
        content: `Calificación: ${input.rating}/5\n\nTítulo: ${input.title}\n\nContenido:\n${input.content}\n\nServicio: ${input.service || "General"}\n\nEmail: ${input.clientEmail}`,
      });

      return { success: true };
    }),

  /** Get all approved reviews (public) */
  listApproved: publicProcedure.query(async () => {
    return listApprovedReviews();
  }),

  /** Get reviews by service (public) */
  byService: publicProcedure
    .input(z.object({ service: z.string() }))
    .query(async ({ input }) => {
      return getReviewsByService(input.service);
    }),

  /** Get average rating (public) */
  averageRating: publicProcedure.query(async () => {
    return getAverageRating();
  }),

  /** Get all reviews including pending (admin only) */
  listAll: adminProcedure.query(async () => {
    return listAllReviews();
  }),

  /** Get pending reviews (admin only) */
  listPending: adminProcedure.query(async () => {
    return listPendingReviews();
  }),

  /** Get a specific review (admin only) */
  getById: adminProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const review = await getReviewById(input.id);
      if (!review) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Reseña no encontrada" });
      }
      return review;
    }),

  /** Approve a review (admin only) */
  approve: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const review = await getReviewById(input.id);
      if (!review) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Reseña no encontrada" });
      }

      await approveReview(input.id);

      // Notify owner
      await notifyOwner({
        title: `✅ Reseña aprobada: ${review.title}`,
        content: `La reseña de ${review.clientName} ha sido aprobada y es visible públicamente.`,
      });

      return { success: true };
    }),

  /** Reject/delete a review (admin only) */
  reject: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const review = await getReviewById(input.id);
      if (!review) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Reseña no encontrada" });
      }

      await rejectReview(input.id);

      return { success: true };
    }),
});
