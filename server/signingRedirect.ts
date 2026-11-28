import type { Request, Response } from "express";
import {
  getSigningAccessById,
  isSigningAccessUnavailable,
  normalizeSigningDestination,
  verifySigningRedirectTicket,
} from "./signing";

function applyPrivateHeaders(res: Response) {
  res.set("Cache-Control", "no-store, private, max-age=0");
  res.set("Pragma", "no-cache");
  res.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  res.set("Referrer-Policy", "no-referrer");
}

export async function signingRedirectHandler(req: Request, res: Response) {
  applyPrivateHeaders(res);

  try {
    const ticket = verifySigningRedirectTicket(req.params.ticket || "");
    if (!ticket) {
      return res.status(404).send("Acceso no disponible");
    }

    const access = await getSigningAccessById(ticket.accessId);
    if (!access || isSigningAccessUnavailable(access)) {
      return res.status(404).send("Acceso no disponible");
    }

    const destinationUrl = normalizeSigningDestination(access.destinationUrl);
    return res.redirect(302, destinationUrl);
  } catch (error) {
    console.error("[SigningRedirect] Secure redirect failed:", error);
    return res.status(404).send("Acceso no disponible");
  }
}
