/**
 * Scheduled handler: appointment reminders
 * Runs every hour, checks for appointments 24h away, and notifies the owner.
 */
import type { Request, Response } from "express";
import { sdk } from "../_core/sdk";
import { notifyOwner } from "../_core/notification";
import { sendAppointmentReminderEmail } from "../_core/email";
import { getAppointmentsNeedingReminder, markReminderSent } from "../db";

export async function appointmentRemindersHandler(req: Request, res: Response) {
  try {
    // Authenticate — only cron system can call this
    const user = await sdk.authenticateRequest(req);
    if (!user.isCron || !user.taskUid) {
      return res.status(403).json({ error: "cron-only" });
    }

    // Get appointments needing reminder (24-26h window)
    const appointmentsToRemind = await getAppointmentsNeedingReminder();

    if (appointmentsToRemind.length === 0) {
      return res.json({ ok: true, reminded: 0, message: "No appointments need reminders" });
    }

    let remindedCount = 0;

    for (const { appointment, timeSlot } of appointmentsToRemind) {
      const slotDate = new Date(timeSlot.startTime);
      const formattedDate = slotDate.toLocaleString("es-US", {
        timeZone: "America/Chicago",
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });

      // Notify owner about upcoming appointment
      const notified = await notifyOwner({
        title: `⏰ Recordatorio: Cita mañana con ${appointment.name}`,
        content: [
          `Tienes una cita programada para mañana:`,
          ``,
          `👤 Cliente: ${appointment.name}`,
          `📧 Email: ${appointment.email}`,
          `📱 Teléfono: ${appointment.phone || "No proporcionado"}`,
          `📋 Servicio: ${appointment.service || "General"}`,
          `🕐 Fecha y hora: ${formattedDate}`,
          `⏱ Duración: ${timeSlot.durationMinutes} minutos`,
          appointment.message ? `\n💬 Nota del cliente: ${appointment.message}` : "",
        ]
          .filter(Boolean)
          .join("\n"),
      });

      // Send reminder email to client
      const emailSent = await sendAppointmentReminderEmail(
        appointment.name,
        appointment.email,
        slotDate,
        appointment.service || "Consulta General"
      );

      if (notified && emailSent) {
        await markReminderSent(appointment.id);
        remindedCount++;
      } else {
        if (!notified) {
          console.warn(`[Reminders] Failed to send owner notification for appointment ${appointment.id}`);
        }
        if (!emailSent) {
          console.warn(`[Reminders] Failed to send email reminder for appointment ${appointment.id}`);
        }
      }
    }

    return res.json({
      ok: true,
      reminded: remindedCount,
      total: appointmentsToRemind.length,
    });
  } catch (error) {
    console.error("[Reminders] Handler error:", error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : "Unknown error",
      stack: error instanceof Error ? error.stack : undefined,
      context: { url: req.url, taskUid: (req as any).taskUid },
      timestamp: new Date().toISOString(),
    });
  }
}
