export function buildWhatsAppMessage(details?: { name?: string; date?: string }): string {
  const name = details?.name ? `Mi nombre es ${details.name}.` : "";
  const date = details?.date ? `Tengo una sesión agendada para el ${details.date}.` : "";
  const msg = `Hola Yani, acabo de reservar una consulta en tu sitio web. ${name} ${date} Quiero confirmar mi cita y completar el pago. ¡Gracias!`;
  return `https://wa.me/14323161650?text=${encodeURIComponent(msg)}`;
}
