import { stripe } from "./stripe";
import { getDb } from "../db";
import { paidConsultations } from "../../drizzle/schema";
import { eq } from "drizzle-orm";
import { notifyOwner } from "./notification";
import { sendAppointmentConfirmationEmail } from "./email";

/**
 * Handle Stripe webhook events
 */
export async function handleStripeWebhook(event: any) {
  // Test events always return success
  if (event.id.startsWith("evt_test_")) {
    console.log("[Webhook] Test event detected, returning verification response");
    return { verified: true };
  }

  const db = await getDb();
  if (!db) {
    console.error("[Webhook] Database not available");
    return { error: "Database not available" };
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        const { clientName, clientEmail, service, consultationTime, durationMinutes, notes } = session.metadata || {};

        if (!session.payment_intent) {
          console.error("[Webhook] No payment intent in session");
          return { error: "No payment intent" };
        }

        // Create paid consultation record
        await db.insert(paidConsultations).values({
          clientName: clientName || "Unknown",
          clientEmail: clientEmail || "",
          service: service || "General",
          consultationTime: parseInt(consultationTime || "0"),
          durationMinutes: parseInt(durationMinutes || "30"),
          amountCents: session.amount_total || 5000,
          stripePaymentIntentId: session.payment_intent,
          paymentStatus: "succeeded",
          notes: notes || null,
        });

        // Notify owner
        const consultDate = new Date(parseInt(consultationTime || "0"));
        await notifyOwner({
          title: `💰 Consulta pagada confirmada: ${clientName}`,
          content: `Servicio: ${service}\nFecha: ${consultDate.toLocaleString("es-US", { timeZone: "America/Chicago" })}\nEmail: ${clientEmail}\nMonto: $50.00`,
        });

        // Send confirmation email to client
        const consultationDate = new Date(parseInt(consultationTime || "0"));
        await sendAppointmentConfirmationEmail(
          clientName || "Cliente",
          clientEmail || "",
          consultationDate,
          service || "General"
        );

        console.log(`[Webhook] Paid consultation created for ${clientEmail}`);
        break;
      }

      case "checkout.session.async_payment_failed": {
        const session = event.data.object;
        const { clientEmail, clientName } = session.metadata || {};

        console.warn(`[Webhook] Payment failed for ${clientEmail}`);

        // Notify owner of failed payment
        await notifyOwner({
          title: `❌ Pago fallido: ${clientName}`,
          content: `El cliente ${clientEmail} intentó pagar pero el pago fue rechazado.`,
        });

        break;
      }

      case "payment_intent.payment_failed": {
        const paymentIntent = event.data.object;
        console.error(`[Webhook] Payment intent failed: ${paymentIntent.id}`);
        break;
      }

      default:
        console.log(`[Webhook] Unhandled event type: ${event.type}`);
    }

    return { received: true };
  } catch (error) {
    console.error("[Webhook] Error processing event:", error);
    throw error;
  }
}
