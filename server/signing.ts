import {
  createCipheriv,
  createDecipheriv,
  createHash,
  createHmac,
  randomBytes,
  randomInt,
  randomUUID,
  timingSafeEqual,
} from "node:crypto";
import { and, desc, eq, isNull } from "drizzle-orm";
import { signingAccesses, type SigningAccess } from "../drizzle/schema";
import { ENV } from "./_core/env";
import { getDb } from "./db";

const ACCESS_CODE_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
export const ALLOWED_SIGNING_HOSTS = new Set(["tramites.opapeleo.com"]);

function getSecretKey() {
  if (!ENV.cookieSecret) {
    throw new Error("JWT_SECRET is required for signing access encryption");
  }
  return createHash("sha256").update(ENV.cookieSecret).digest();
}

export function hashSigningSecret(value: string) {
  return createHmac("sha256", getSecretKey()).update(value).digest("hex");
}

export function encryptSigningSecret(value: string) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", getSecretKey(), iv);
  const encrypted = Buffer.concat([cipher.update(value, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `v1.${iv.toString("base64url")}.${tag.toString("base64url")}.${encrypted.toString("base64url")}`;
}

export function decryptSigningSecret(value: string) {
  const [version, ivPart, tagPart, encryptedPart] = value.split(".");
  if (version !== "v1" || !ivPart || !tagPart || !encryptedPart) {
    throw new Error("Invalid encrypted signing secret");
  }
  const decipher = createDecipheriv("aes-256-gcm", getSecretKey(), Buffer.from(ivPart, "base64url"));
  decipher.setAuthTag(Buffer.from(tagPart, "base64url"));
  return Buffer.concat([
    decipher.update(Buffer.from(encryptedPart, "base64url")),
    decipher.final(),
  ]).toString("utf8");
}

export function normalizeSigningDestination(rawUrl: string) {
  let destination: URL;
  try {
    destination = new URL(rawUrl.trim());
  } catch {
    throw new Error("El enlace del proveedor no es válido");
  }

  const hostname = destination.hostname.toLowerCase();
  if (
    destination.protocol !== "https:" ||
    destination.username ||
    destination.password ||
    destination.port ||
    !ALLOWED_SIGNING_HOSTS.has(hostname)
  ) {
    throw new Error("El enlace debe usar HTTPS y pertenecer al proveedor autorizado");
  }

  destination.hash = "";
  return destination.toString();
}

function generateAccessCode() {
  return Array.from({ length: 8 }, () => ACCESS_CODE_ALPHABET[randomInt(ACCESS_CODE_ALPHABET.length)]).join("");
}

export function isSigningAccessUnavailable(access: Pick<SigningAccess, "status" | "expiresAt">, now = Date.now()) {
  return access.status !== "active" || (access.expiresAt !== null && access.expiresAt.getTime() <= now);
}

export function calculateFirstOpenExpiry(openedAt: Date, accessWindowMinutes: number) {
  return new Date(openedAt.getTime() + accessWindowMinutes * 60_000);
}

export function normalizeAccessCode(value: string) {
  const normalized = value.trim().toUpperCase();
  if (!/^\d{5}$/.test(normalized) && !/^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}$/.test(normalized)) {
    throw new Error("El código debe tener 5 dígitos o 8 caracteres válidos");
  }
  return normalized;
}

async function persistExpiredStatus(access: SigningAccess) {
  if (access.status === "active" && isSigningAccessUnavailable(access)) {
    const db = await getDb();
    if (db) {
      await db.update(signingAccesses).set({ status: "expired" }).where(eq(signingAccesses.id, access.id));
    }
    return { ...access, status: "expired" as const };
  }
  return access;
}

async function requireDb() {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  return db;
}

export async function createSigningAccess(input: {
  destinationUrl: string;
  expiresAt?: Date | null;
  accessWindowMinutes?: number | null;
  accessCode?: string;
  createdBy: number;
}) {
  const accessWindowMinutes = input.accessWindowMinutes ?? null;
  if (accessWindowMinutes !== null && (!Number.isInteger(accessWindowMinutes) || accessWindowMinutes < 1 || accessWindowMinutes > 1_440)) {
    throw new Error("La duración desde la primera apertura debe estar entre 1 y 1440 minutos");
  }
  if (accessWindowMinutes !== null && input.expiresAt) {
    throw new Error("Seleccione un vencimiento fijo o una duración desde la primera apertura, no ambos");
  }
  if (accessWindowMinutes === null && input.expiresAt && input.expiresAt.getTime() <= Date.now() + 5 * 60_000) {
    throw new Error("La fecha de vencimiento debe estar en el futuro");
  }

  const db = await requireDb();
  const token = randomBytes(32).toString("base64url");
  const accessCode = input.accessCode ? normalizeAccessCode(input.accessCode) : generateAccessCode();
  const id = randomUUID();
  const destinationUrl = normalizeSigningDestination(input.destinationUrl);

  await db.insert(signingAccesses).values({
    id,
    tokenHash: hashSigningSecret(token),
    tokenEncrypted: encryptSigningSecret(token),
    accessCodeHash: hashSigningSecret(accessCode),
    accessCodeEncrypted: encryptSigningSecret(accessCode),
    destinationUrl,
    status: "active",
    expiresAt: input.expiresAt ?? null,
    accessWindowMinutes,
    createdBy: input.createdBy,
  });

  return { id, token, accessCode, destinationUrl, expiresAt: input.expiresAt ?? null, accessWindowMinutes };
}

export async function listSigningAccesses() {
  const db = await requireDb();
  const rows = await db.select().from(signingAccesses).orderBy(desc(signingAccesses.createdAt));
  return Promise.all(
    rows.map(async row => {
      const access = await persistExpiredStatus(row);
      return {
        id: access.id,
        token: decryptSigningSecret(access.tokenEncrypted),
        accessCode: decryptSigningSecret(access.accessCodeEncrypted),
        destinationUrl: access.destinationUrl,
        status: access.status,
        expiresAt: access.expiresAt,
        accessWindowMinutes: access.accessWindowMinutes,
        firstOpenedAt: access.firstOpenedAt,
        createdAt: access.createdAt,
        updatedAt: access.updatedAt,
      };
    }),
  );
}

export async function getSigningAccessByToken(token: string) {
  const db = await requireDb();
  const [row] = await db
    .select()
    .from(signingAccesses)
    .where(eq(signingAccesses.tokenHash, hashSigningSecret(token)))
    .limit(1);
  return row ? persistExpiredStatus(row) : undefined;
}

export async function getSigningAccessById(id: string) {
  const db = await requireDb();
  const [row] = await db.select().from(signingAccesses).where(eq(signingAccesses.id, id)).limit(1);
  return row ? persistExpiredStatus(row) : undefined;
}

export async function resolveSigningCode(accessCode: string) {
  const db = await requireDb();
  const [row] = await db
    .select()
    .from(signingAccesses)
    .where(eq(signingAccesses.accessCodeHash, hashSigningSecret(accessCode.trim().toUpperCase())))
    .limit(1);
  if (!row) return undefined;
  const access = await persistExpiredStatus(row);
  if (access.status !== "active") return undefined;
  return { access, token: decryptSigningSecret(access.tokenEncrypted) };
}

export async function validateSigningAccess(token: string, accessCode: string) {
  const access = await getSigningAccessByToken(token);
  if (!access || access.status !== "active") return undefined;

  const supplied = Buffer.from(hashSigningSecret(accessCode.trim().toUpperCase()), "hex");
  const expected = Buffer.from(access.accessCodeHash, "hex");
  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) return undefined;

  const destinationUrl = normalizeSigningDestination(access.destinationUrl);
  return { access, destinationUrl };
}

export async function activateSigningAccess(token: string) {
  const access = await getSigningAccessByToken(token);
  if (!access || isSigningAccessUnavailable(access)) return undefined;
  if (access.firstOpenedAt) return access;

  const db = await requireDb();
  const openedAt = new Date();
  const expiresAt = access.accessWindowMinutes
    ? calculateFirstOpenExpiry(openedAt, access.accessWindowMinutes)
    : access.expiresAt;

  await db
    .update(signingAccesses)
    .set({ firstOpenedAt: openedAt, expiresAt })
    .where(and(eq(signingAccesses.id, access.id), eq(signingAccesses.status, "active"), isNull(signingAccesses.firstOpenedAt)));

  const refreshed = await getSigningAccessById(access.id);
  return refreshed && !isSigningAccessUnavailable(refreshed) ? refreshed : undefined;
}

export async function markSigningAccessOpened(id: string) {
  const db = await requireDb();
  await db
    .update(signingAccesses)
    .set({ firstOpenedAt: new Date() })
    .where(and(eq(signingAccesses.id, id), eq(signingAccesses.status, "active")));
}

export async function updateSigningDestination(id: string, rawUrl: string) {
  const db = await requireDb();
  const destinationUrl = normalizeSigningDestination(rawUrl);
  await db.update(signingAccesses).set({ destinationUrl }).where(eq(signingAccesses.id, id));
  return destinationUrl;
}

export async function updateSigningExpiry(id: string, expiresAt: Date) {
  if (expiresAt.getTime() <= Date.now() + 5 * 60_000) {
    throw new Error("La fecha de vencimiento debe estar en el futuro");
  }
  const db = await requireDb();
  await db
    .update(signingAccesses)
    .set({ expiresAt, accessWindowMinutes: null, firstOpenedAt: null, status: "active" })
    .where(eq(signingAccesses.id, id));
}

export async function updateSigningAccessWindow(id: string, accessWindowMinutes: number) {
  if (!Number.isInteger(accessWindowMinutes) || accessWindowMinutes < 1 || accessWindowMinutes > 1_440) {
    throw new Error("La duración desde la primera apertura debe estar entre 1 y 1440 minutos");
  }
  const db = await requireDb();
  await db
    .update(signingAccesses)
    .set({ expiresAt: null, accessWindowMinutes, firstOpenedAt: null, status: "active" })
    .where(eq(signingAccesses.id, id));
}

export async function revokeSigningAccess(id: string) {
  const db = await requireDb();
  await db.update(signingAccesses).set({ status: "revoked" }).where(eq(signingAccesses.id, id));
}

export async function regenerateSigningCredentials(id: string) {
  const db = await requireDb();
  const [current] = await db.select().from(signingAccesses).where(eq(signingAccesses.id, id)).limit(1);
  if (!current) throw new Error("Acceso no encontrado");
  const token = randomBytes(32).toString("base64url");
  const accessCode = generateAccessCode();
  await db
    .update(signingAccesses)
    .set({
      tokenHash: hashSigningSecret(token),
      tokenEncrypted: encryptSigningSecret(token),
      accessCodeHash: hashSigningSecret(accessCode),
      accessCodeEncrypted: encryptSigningSecret(accessCode),
      firstOpenedAt: null,
      expiresAt: current.accessWindowMinutes ? null : current.expiresAt,
      status: "active",
    })
    .where(eq(signingAccesses.id, id));
  return { token, accessCode };
}

type RedirectTicketPayload = {
  accessId: string;
  expiresAt: number;
  nonce: string;
};

export function createSigningRedirectTicket(accessId: string) {
  const payload: RedirectTicketPayload = {
    accessId,
    expiresAt: Date.now() + 2 * 60_000,
    nonce: randomBytes(12).toString("base64url"),
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const signature = createHmac("sha256", getSecretKey()).update(encoded).digest("base64url");
  return `${encoded}.${signature}`;
}

export function verifySigningRedirectTicket(ticket: string) {
  const [encoded, signature] = ticket.split(".");
  if (!encoded || !signature) return undefined;
  const expected = createHmac("sha256", getSecretKey()).update(encoded).digest("base64url");
  const suppliedBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (suppliedBuffer.length !== expectedBuffer.length || !timingSafeEqual(suppliedBuffer, expectedBuffer)) {
    return undefined;
  }

  try {
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as RedirectTicketPayload;
    if (!payload.accessId || !payload.expiresAt || payload.expiresAt <= Date.now()) return undefined;
    return payload;
  } catch {
    return undefined;
  }
}
