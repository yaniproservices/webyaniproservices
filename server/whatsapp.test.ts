import { describe, it, expect } from "vitest";
import { buildWhatsAppMessage } from "../client/src/lib/whatsapp";

describe("WhatsApp URL Generation for Appointments", () => {
  it("should generate the correct wa.me link with official number and prefilled message", () => {
    const details = {
      name: "Ana Gomez",
      date: "lunes, 17 de agosto de 2026 a las 10:00",
    };

    const url = buildWhatsAppMessage(details);

    expect(url).toContain("wa.me/14323161650");
    expect(url).not.toContain("17863197679");
    expect(url).toContain(encodeURIComponent("Ana Gomez"));
  });

  it("should generate a valid link even without booking details", () => {
    const url = buildWhatsAppMessage();

    expect(url).toContain("wa.me/14323161650");
    expect(url).not.toContain("17863197679");
  });
});
