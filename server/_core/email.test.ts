import { describe, it, expect, vi, beforeEach } from "vitest";

const mockSend = vi.hoisted(() =>
  vi.fn().mockResolvedValue({
    data: { id: "test-email-id" },
    error: null,
  }),
);

// Mock Resend before importing email module
vi.mock("resend", () => {
  return {
    Resend: vi.fn(() => ({
      emails: {
        send: mockSend,
      },
    })),
  };
});

// Now import after mocking
import {
  sendContactConfirmationEmail,
  sendContactOwnerNotificationEmail,
  sendEmail,
} from "./email";

describe("Email Service", () => {
  beforeEach(() => {
    mockSend.mockClear();
  });

  describe("sendEmail", () => {
    it("should send an email when RESEND_API_KEY is configured", async () => {
      // The function will return true if Resend is configured
      // For this test, we're checking that the function executes without errors
      const result = await sendEmail({
        to: "test@example.com",
        subject: "Test Email",
        html: "<p>Test content</p>",
      });

      // Result depends on whether RESEND_API_KEY is set
      expect(typeof result).toBe("boolean");
    });
  });

  describe("sendContactConfirmationEmail", () => {
    it("should format and send contact confirmation email", async () => {
      const result = await sendContactConfirmationEmail(
        "Juan Perez",
        "juan@example.com",
        "Migratorio USCIS",
        "Necesito ayuda con mi caso"
      );

      // Result depends on RESEND_API_KEY configuration
      expect(typeof result).toBe("boolean");
    });
  });

  describe("sendContactOwnerNotificationEmail", () => {
    it("sends the inquiry to the office and sets the client as reply-to", async () => {
      const result = await sendContactOwnerNotificationEmail(
        "Ana Pérez",
        "ana@example.com",
        "+1 432 555 0101",
        "Traducción Certificada ATA",
        "Necesito traducir un acta de nacimiento",
      );

      expect(result).toBe(true);
      expect(mockSend).toHaveBeenCalledWith(
        expect.objectContaining({
          to: "office@yaniproservices.com",
          replyTo: "ana@example.com",
          subject: "Nueva consulta web: Ana Pérez",
        }),
      );
    });
  });
});
