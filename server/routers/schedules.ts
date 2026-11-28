import { z } from "zod";
import { adminProcedure, publicProcedure } from "../_core/trpc";
import {
  getOperatingHours,
  getOperatingHoursByDay,
  createOperatingHours,
  updateOperatingHours,
  deleteOperatingHours,
  getBlockedDates,
  getBlockedDatesByRange,
  isDateBlocked,
  createBlockedDate,
  deleteBlockedDate,
} from "../db";

export const schedulesRouter = {
  // Operating Hours
  getOperatingHours: publicProcedure.query(async () => {
    return getOperatingHours();
  }),

  getOperatingHoursByDay: publicProcedure
    .input(z.object({ dayOfWeek: z.number().min(0).max(6) }))
    .query(async ({ input }) => {
      return getOperatingHoursByDay(input.dayOfWeek);
    }),

  createOperatingHours: adminProcedure
    .input(
      z.object({
        dayOfWeek: z.number().min(0).max(6),
        startTime: z.string().regex(/^\d{2}:\d{2}$/),
        endTime: z.string().regex(/^\d{2}:\d{2}$/),
        isActive: z.boolean().default(true),
      })
    )
    .mutation(async ({ input }) => {
      await createOperatingHours(input);
      return { success: true };
    }),

  updateOperatingHours: adminProcedure
    .input(
      z.object({
        id: z.number(),
        startTime: z.string().regex(/^\d{2}:\d{2}$/).optional(),
        endTime: z.string().regex(/^\d{2}:\d{2}$/).optional(),
        isActive: z.boolean().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const { id, ...data } = input;
      await updateOperatingHours(id, data);
      return { success: true };
    }),

  deleteOperatingHours: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await deleteOperatingHours(input.id);
      return { success: true };
    }),

  // Blocked Dates
  getBlockedDates: publicProcedure.query(async () => {
    return getBlockedDates();
  }),

  getBlockedDatesByRange: publicProcedure
    .input(
      z.object({
        startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
        endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      })
    )
    .query(async ({ input }) => {
      return getBlockedDatesByRange(input.startDate, input.endDate);
    }),

  isDateBlocked: publicProcedure
    .input(z.object({ date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) }))
    .query(async ({ input }) => {
      return isDateBlocked(input.date);
    }),

  createBlockedDate: adminProcedure
    .input(
      z.object({
        date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
        reason: z.string().min(1).max(200),
      })
    )
    .mutation(async ({ input }) => {
      await createBlockedDate(input);
      return { success: true };
    }),

  deleteBlockedDate: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await deleteBlockedDate(input.id);
      return { success: true };
    }),
};
