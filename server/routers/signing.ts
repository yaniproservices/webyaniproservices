import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { adminProcedure, publicProcedure, router } from "../_core/trpc";
import {
  activateSigningAccess,
  createSigningAccess,
  createSigningRedirectTicket,
  listSigningAccesses,
  regenerateSigningCredentials,
  resolveSigningCode,
  revokeSigningAccess,
  updateSigningAccessWindow,
  updateSigningDestination,
  updateSigningExpiry,
  validateSigningAccess,
} from "../signing";

const accessAttempts = new Map<string, { count: number; resetAt: number }>();
const ACCESS_WINDOW_MS = 15 * 60_000;
const MAX_ACCESS_ATTEMPTS = 15;

const tokenSchema = z.string().regex(/^[A-Za-z0-9_-]{43}$/);
const codeSchema = z.string().trim().toUpperCase().regex(/^(\d{5}|[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8})$/);

function publicAccessError() {
  return new TRPCError({
    code: "NOT_FOUND",
    message: "No pudimos validar este acceso. Revise el código recibido o comuníquese con nosotros para solicitar uno nuevo.",
  });
}

function adminInputError(error: unknown) {
  return new TRPCError({
    code: "BAD_REQUEST",
    message: error instanceof Error ? error.message : "No se pudo completar la operación",
  });
}

function enforceAccessRateLimit(request: { headers: Record<string, unknown>; socket?: { remoteAddress?: string } }) {
  const forwarded = request.headers["x-forwarded-for"];
  const key = (Array.isArray(forwarded) ? forwarded[0] : String(forwarded || "").split(",")[0]).trim()
    || request.socket?.remoteAddress
    || "unknown";
  const now = Date.now();
  const current = accessAttempts.get(key);
  if (!current || current.resetAt <= now) {
    accessAttempts.set(key, { count: 1, resetAt: now + ACCESS_WINDOW_MS });
    return;
  }
  if (current.count >= MAX_ACCESS_ATTEMPTS) {
    throw new TRPCError({ code: "TOO_MANY_REQUESTS", message: "Demasiados intentos. Espere unos minutos antes de volver a intentar." });
  }
  current.count += 1;
}

export const signingRouter = router({
  resolveCode: publicProcedure
    .input(z.object({ accessCode: codeSchema }))
    .mutation(async ({ ctx, input }) => {
      enforceAccessRateLimit(ctx.req);
      const resolved = await resolveSigningCode(input.accessCode);
      if (!resolved) throw publicAccessError();
      return { token: resolved.token };
    }),

  open: publicProcedure
    .input(z.object({ token: tokenSchema }))
    .mutation(async ({ ctx, input }) => {
      enforceAccessRateLimit(ctx.req);
      const access = await activateSigningAccess(input.token);
      if (!access) throw publicAccessError();
      return {
        expiresAt: access.expiresAt,
        firstOpenedAt: access.firstOpenedAt,
        accessWindowMinutes: access.accessWindowMinutes,
      };
    }),

  prepareRedirect: publicProcedure
    .input(z.object({ token: tokenSchema, accessCode: codeSchema }))
    .mutation(async ({ ctx, input }) => {
      enforceAccessRateLimit(ctx.req);
      const activeWindow = await activateSigningAccess(input.token);
      if (!activeWindow) throw publicAccessError();
      const validated = await validateSigningAccess(input.token, input.accessCode);
      if (!validated) throw publicAccessError();
      return { redirectPath: `/api/signing/redirect/${createSigningRedirectTicket(validated.access.id)}` };
    }),

  admin: router({
    list: adminProcedure.query(async () => listSigningAccesses()),

    create: adminProcedure
      .input(
        z.object({
          destinationUrl: z.string().url().max(2048),
          expiresAt: z.number().int().positive().optional(),
          accessWindowMinutes: z.number().int().min(1).max(1_440).optional(),
        }),
      )
      .mutation(async ({ ctx, input }) => {
        try {
          return await createSigningAccess({
            destinationUrl: input.destinationUrl,
            expiresAt: input.expiresAt ? new Date(input.expiresAt) : null,
            accessWindowMinutes: input.accessWindowMinutes ?? null,
            createdBy: ctx.user.id,
          });
        } catch (error) {
          throw adminInputError(error);
        }
      }),

    replaceDestination: adminProcedure
      .input(z.object({ id: z.string().uuid(), destinationUrl: z.string().url().max(2048) }))
      .mutation(async ({ input }) => {
        try {
          const destinationUrl = await updateSigningDestination(input.id, input.destinationUrl);
          return { success: true, destinationUrl };
        } catch (error) {
          throw adminInputError(error);
        }
      }),

    updateExpiry: adminProcedure
      .input(z.object({ id: z.string().uuid(), expiresAt: z.number().int().positive() }))
      .mutation(async ({ input }) => {
        try {
          await updateSigningExpiry(input.id, new Date(input.expiresAt));
          return { success: true };
        } catch (error) {
          throw adminInputError(error);
        }
      }),

    startOnFirstOpen: adminProcedure
      .input(z.object({ id: z.string().uuid(), accessWindowMinutes: z.number().int().min(1).max(1_440) }))
      .mutation(async ({ input }) => {
        try {
          await updateSigningAccessWindow(input.id, input.accessWindowMinutes);
          return { success: true };
        } catch (error) {
          throw adminInputError(error);
        }
      }),

    revoke: adminProcedure
      .input(z.object({ id: z.string().uuid() }))
      .mutation(async ({ input }) => {
        await revokeSigningAccess(input.id);
        return { success: true };
      }),

    regenerate: adminProcedure
      .input(z.object({ id: z.string().uuid() }))
      .mutation(async ({ input }) => regenerateSigningCredentials(input.id)),
  }),
});
