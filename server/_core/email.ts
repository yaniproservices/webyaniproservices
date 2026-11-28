import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;

if (!resendApiKey) {
  console.warn("[Email] RESEND_API_KEY not configured. Email sending will be disabled.");
}

const resend = resendApiKey ? new Resend(resendApiKey) : null;

export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}

const OFFICE_EMAIL = "office@yaniproservices.com";

function escapeHtml(value: string): string {
  return value.replace(/[&<>'"]/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "'": "&#39;",
      '"': "&quot;",
    };
    return entities[character];
  });
}

/**
 * Send an email using Resend
 * Returns true if successful, false if failed or not configured
 */
export async function sendEmail(options: EmailOptions): Promise<boolean> {
  if (!resend) {
    console.warn("[Email] Resend not configured. Email not sent to:", options.to);
    return false;
  }

  try {
    const result = await resend.emails.send({
      from: "noreply@yaniproservices.com",
      to: options.to,
      subject: options.subject,
      html: options.html,
      replyTo: options.replyTo,
    });

    if (result.error) {
      console.error("[Email] Failed to send email:", result.error);
      return false;
    }

    console.log("[Email] Email sent successfully to:", options.to, "ID:", result.data?.id);
    return true;
  } catch (error) {
    console.error("[Email] Error sending email:", error);
    return false;
  }
}

/**
 * Send confirmation email when a contact inquiry is submitted
 */
export async function sendContactConfirmationEmail(
  clientName: string,
  clientEmail: string,
  service: string,
  message: string
): Promise<boolean> {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #001A5E;">¡Hemos recibido tu información!</h2>
      <p>Hola <strong>${clientName}</strong>,</p>
      <p>Gracias por contactarnos. Hemos recibido tu información sobre <strong>${service || "servicios generales"}</strong>.</p>
      
      <div style="background-color: #F8F6F1; padding: 15px; border-radius: 8px; margin: 20px 0;">
        <h3 style="color: #001A5E; margin-top: 0;">Resumen de tu caso:</h3>
        <p><strong>Servicio:</strong> ${service || "General"}</p>
        <p><strong>Tu mensaje:</strong></p>
        <p style="color: #666;">${message}</p>
      </div>
      
      <p>Nos pondremos en contacto contigo dentro de las próximas 24 horas para discutir tu caso y brindarte la mejor solución.</p>
      
      <p>Si tienes preguntas urgentes, no dudes en contactarnos directamente.</p>
      
      <p style="color: #666; font-size: 14px; margin-top: 30px;">
        <strong>Yani Pro Services</strong><br>
        Servicios Migratorios y de Impuestos
      </p>
    </div>
  `;

  return sendEmail({
    to: clientEmail,
    subject: "Hemos recibido tu información - Yani Pro Services",
    html,
    replyTo: "office@yaniproservices.com",
  });
}

/** Send the office a copy of every new inquiry with direct reply enabled. */
export async function sendContactOwnerNotificationEmail(
  clientName: string,
  clientEmail: string,
  phone: string,
  service: string,
  message: string,
): Promise<boolean> {
  const safeName = escapeHtml(clientName);
  const safeEmail = escapeHtml(clientEmail);
  const safePhone = escapeHtml(phone || "No proporcionado");
  const safeService = escapeHtml(service || "Consulta general");
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");
  const safeSubjectName = clientName.replace(/[\r\n]+/g, " ").trim();

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #001A5E;">
      <div style="background: #001A5E; color: #ffffff; padding: 20px 24px; border-radius: 12px 12px 0 0;">
        <h2 style="margin: 0;">Nueva consulta desde la página web</h2>
      </div>
      <div style="border: 1px solid #e5e7eb; border-top: 0; padding: 24px; border-radius: 0 0 12px 12px;">
        <p><strong>Nombre:</strong> ${safeName}</p>
        <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
        <p><strong>Teléfono:</strong> ${safePhone}</p>
        <p><strong>Servicio:</strong> ${safeService}</p>
        <div style="background: #F8F6F1; border-left: 4px solid #F1BB4C; margin-top: 20px; padding: 16px;">
          <strong>Mensaje:</strong>
          <p style="margin-bottom: 0; line-height: 1.6;">${safeMessage}</p>
        </div>
      </div>
    </div>
  `;

  return sendEmail({
    to: OFFICE_EMAIL,
    subject: `Nueva consulta web: ${safeSubjectName || "Cliente"}`,
    html,
    replyTo: clientEmail,
  });
}

/**
 * Send confirmation email when an appointment is booked
 */
export async function sendAppointmentConfirmationEmail(
  clientName: string,
  clientEmail: string,
  appointmentDate: Date,
  service: string
): Promise<boolean> {
  const formattedDate = appointmentDate.toLocaleString("es-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Chicago",
  });

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #001A5E;">¡Tu sesión ha sido confirmada!</h2>
      <p>Hola <strong>${clientName}</strong>,</p>
      <p>Tu sesión ha sido agendada exitosamente. Aquí están los detalles:</p>
      
      <div style="background-color: #F8F6F1; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #F1BB4C;">
        <h3 style="color: #001A5E; margin-top: 0;">📅 Detalles de tu sesión:</h3>
        <p><strong>Fecha y hora:</strong> ${formattedDate}</p>
        <p><strong>Servicio:</strong> ${service || "Sesión General"}</p>
        <p><strong>Duración:</strong> 30 minutos</p>
      </div>
      
      <h3 style="color: #001A5E;">Próximos pasos:</h3>
      <ul style="color: #666;">
        <li>Recibirás un recordatorio 24 horas antes de tu sesión</li>
        <li>Por favor, llega 5 minutos antes de la hora programada</li>
        <li>Prepara cualquier documento relevante para tu caso</li>
      </ul>
      
      <p style="color: #666; margin-top: 20px;">
        Si necesitas cancelar o reprogramar tu sesión, contáctanos lo antes posible.
      </p>
      
      <p style="color: #666; font-size: 14px; margin-top: 30px;">
        <strong>Yani Pro Services</strong><br>
        Servicios Migratorios y de Impuestos
      </p>
    </div>
  `;

  return sendEmail({
    to: clientEmail,
    subject: "Sesión confirmada - Yani Pro Services",
    html,
    replyTo: "office@yaniproservices.com",
  });
}

/**
 * Send appointment reminder email 24 hours before
 */
export async function sendAppointmentReminderEmail(
  clientName: string,
  clientEmail: string,
  appointmentDate: Date,
  service: string
): Promise<boolean> {
  const formattedDate = appointmentDate.toLocaleString("es-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Chicago",
  });

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #001A5E;">⏰ Recordatorio de tu sesión</h2>
      <p>Hola <strong>${clientName}</strong>,</p>
      <p>Te recordamos que tienes una sesión programada mañana:</p>
      
      <div style="background-color: #FFF3CD; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #F1BB4C;">
        <h3 style="color: #001A5E; margin-top: 0;">📅 Tu sesión:</h3>
        <p><strong>Fecha y hora:</strong> ${formattedDate}</p>
        <p><strong>Servicio:</strong> ${service || "Sesión General"}</p>
      </div>
      
      <h3 style="color: #001A5E;">Recomendaciones:</h3>
      <ul style="color: #666;">
        <li>Llega 5 minutos antes de la hora programada</li>
        <li>Ten a mano cualquier documento relevante</li>
        <li>Prepara una lista de preguntas o temas a discutir</li>
      </ul>
      
      <p style="color: #666; margin-top: 20px;">
        Si necesitas cancelar o reprogramar, contáctanos inmediatamente.
      </p>
      
      <p style="color: #666; font-size: 14px; margin-top: 30px;">
        <strong>Yani Pro Services</strong><br>
        Servicios Migratorios y de Impuestos
      </p>
    </div>
  `;

  return sendEmail({
    to: clientEmail,
    subject: "Recordatorio: Tu sesión es mañana - Yani Pro Services",
    html,
    replyTo: "office@yaniproservices.com",
  });
}

/**
 * Send case status update email
 */
export async function sendCaseStatusUpdateEmail(
  clientName: string,
  clientEmail: string,
  caseId: number,
  newStatus: string,
  notes?: string
): Promise<boolean> {
  const statusLabels: Record<string, string> = {
    initial_consultation: "Sesión Inicial",
    documents_pending: "Documentos Pendientes",
    in_progress: "En Proceso",
    under_review: "En Revisión",
    completed: "Completado",
    closed: "Cerrado",
  };

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #001A5E;">📋 Actualización de tu caso</h2>
      <p>Hola <strong>${clientName}</strong>,</p>
      <p>Tu caso ha sido actualizado. Aquí están los detalles:</p>
      
      <div style="background-color: #F8F6F1; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #F1BB4C;">
        <h3 style="color: #001A5E; margin-top: 0;">Nuevo estado:</h3>
        <p style="font-size: 18px; color: #F1BB4C; font-weight: bold;">${statusLabels[newStatus] || newStatus}</p>
        ${notes ? `<p><strong>Notas:</strong> ${notes}</p>` : ""}
      </div>
      
      <p style="color: #666;">
        Si tienes preguntas sobre esta actualización o necesitas más información, no dudes en contactarnos.
      </p>
      
      <p style="color: #666; font-size: 14px; margin-top: 30px;">
        <strong>Yani Pro Services</strong><br>
        Servicios Migratorios y de Impuestos
      </p>
    </div>
  `;

  return sendEmail({
    to: clientEmail,
    subject: `Actualización de tu caso - ${statusLabels[newStatus] || newStatus}`,
    html,
    replyTo: "office@yaniproservices.com",
  });
}
