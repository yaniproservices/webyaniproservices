import { beforeAll, describe, expect, it, vi } from "vitest";

let signing: typeof import("./signing");

beforeAll(async () => {
  vi.stubEnv("JWT_SECRET", "test-signing-secret-with-sufficient-entropy");
  vi.resetModules();
  signing = await import("./signing");
});

describe("private signing access security", () => {
  it("accepts only HTTPS URLs from the authorized provider", () => {
    expect(signing.normalizeSigningDestination("https://tramites.opapeleo.com/firmar/abc"))
      .toBe("https://tramites.opapeleo.com/firmar/abc");
    expect(() => signing.normalizeSigningDestination("http://tramites.opapeleo.com/firmar/abc")).toThrow();
    expect(() => signing.normalizeSigningDestination("https://evil.example/firmar/abc")).toThrow();
    expect(() => signing.normalizeSigningDestination("https://tramites.opapeleo.com.evil.example/abc")).toThrow();
  });

  it("encrypts secrets at rest and restores them only with the server key", () => {
    const encrypted = signing.encryptSigningSecret("PRIVATE-CODE");
    expect(encrypted).not.toContain("PRIVATE-CODE");
    expect(signing.decryptSigningSecret(encrypted)).toBe("PRIVATE-CODE");
  });

  it("creates tamper-resistant short-lived redirect tickets", () => {
    const ticket = signing.createSigningRedirectTicket("11111111-1111-4111-8111-111111111111");
    expect(signing.verifySigningRedirectTicket(ticket)?.accessId).toBe("11111111-1111-4111-8111-111111111111");
    expect(signing.verifySigningRedirectTicket(`${ticket.slice(0, -1)}x`)).toBeUndefined();
  });

  it("produces deterministic keyed hashes without exposing the original value", () => {
    const first = signing.hashSigningSecret("ABC23456");
    expect(first).toHaveLength(64);
    expect(first).toBe(signing.hashSigningSecret("ABC23456"));
    expect(first).not.toContain("ABC23456");
  });

  it("isolates two client credentials so one code cannot match the other access", () => {
    const tokenA = "A".repeat(43);
    const tokenB = "B".repeat(43);
    const codeA = "ABC23456";
    const codeB = "XYZ98765";

    expect(signing.hashSigningSecret(tokenA)).not.toBe(signing.hashSigningSecret(tokenB));
    expect(signing.hashSigningSecret(codeA)).not.toBe(signing.hashSigningSecret(codeB));
    expect(signing.hashSigningSecret(codeA)).not.toBe(signing.hashSigningSecret(codeB.slice(0, -1) + "6"));
  });

  it("treats revoked and time-expired accesses as unavailable", () => {
    const future = new Date(Date.now() + 60_000);
    const past = new Date(Date.now() - 60_000);
    expect(signing.isSigningAccessUnavailable({ status: "active", expiresAt: future })).toBe(false);
    expect(signing.isSigningAccessUnavailable({ status: "active", expiresAt: null })).toBe(false);
    expect(signing.isSigningAccessUnavailable({ status: "active", expiresAt: past })).toBe(true);
    expect(signing.isSigningAccessUnavailable({ status: "revoked", expiresAt: future })).toBe(true);
  });

  it("calculates a ten-minute expiry from the exact first-open timestamp", () => {
    const openedAt = new Date("2026-09-14T12:00:00.000Z");
    expect(signing.calculateFirstOpenExpiry(openedAt, 10).toISOString())
      .toBe("2026-09-14T12:10:00.000Z");
  });

  it("accepts the simple five-digit client code and preserves legacy codes", () => {
    expect(signing.normalizeAccessCode("48217")).toBe("48217");
    expect(signing.normalizeAccessCode(" abc23456 ")).toBe("ABC23456");
    expect(() => signing.normalizeAccessCode("4821")).toThrow();
  });
});
