import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { DollarSign, Info, CheckCircle, MessageCircle } from "lucide-react";
import { buildWhatsAppMessage as buildWhatsAppMessageUtil } from "@/lib/whatsapp";

export default function ConsultaPagada() {
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<{ name?: string; email?: string; date?: string } | null>(null);

  useEffect(() => {
    let whatsappRedirectTimeout: number | undefined;

    // Load Calendly script
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    // Escuchar eventos de Calendly para detectar cuando se agenda una cita
    const handleCalendlyEvent = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com") return;
      if (e.data?.event === "calendly.event_scheduled") {
        const payload = e.data?.payload;
        const invitee = payload?.invitee;
        const eventTime = payload?.event?.start_time;

        const details = {
          name: invitee?.name ?? "",
          email: invitee?.email ?? "",
          date: eventTime ? new Date(eventTime).toLocaleString("es-ES", {
            weekday: "long", year: "numeric", month: "long", day: "numeric",
            hour: "2-digit", minute: "2-digit",
          }) : "",
        };

        setBookingDetails(details);
        setBookingConfirmed(true);
        window.scrollTo({ top: 0, behavior: "smooth" });

        // Redirigir exclusivamente al WhatsApp oficial después de confirmar la reserva.
        const whatsappUrl = buildWhatsAppMessageUtil(details);
        whatsappRedirectTimeout = window.setTimeout(() => {
          window.location.assign(whatsappUrl);
        }, 1200);
      }
    };

    window.addEventListener("message", handleCalendlyEvent);

    return () => {
      if (whatsappRedirectTimeout) {
        window.clearTimeout(whatsappRedirectTimeout);
      }
      document.body.removeChild(script);
      window.removeEventListener("message", handleCalendlyEvent);
    };
  }, []);

  const buildWhatsAppMessage = () => buildWhatsAppMessageUtil(bookingDetails ?? undefined);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F8F6F1] to-white py-12 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Banner de confirmación post-Calendly */}
        {bookingConfirmed && (
          <div
            className="mb-8 rounded-2xl overflow-hidden shadow-2xl"
            style={{
              animation: "slideDownFade 0.5s cubic-bezier(0.23,1,0.32,1) both",
            }}
          >
            <style>{`
              @keyframes slideDownFade {
                from { opacity: 0; transform: translateY(-24px) scale(0.97); }
                to   { opacity: 1; transform: translateY(0)   scale(1);    }
              }
              @keyframes pulseRing {
                0%   { transform: scale(1);    opacity: 0.6; }
                70%  { transform: scale(1.55); opacity: 0;   }
                100% { transform: scale(1.55); opacity: 0;   }
              }
              @keyframes waBounce {
                0%, 100% { transform: scale(1);    }
                30%       { transform: scale(1.08); }
                60%       { transform: scale(0.96); }
              }
              .wa-btn-pulse {
                animation: waBounce 2.4s ease-in-out infinite;
              }
              .wa-btn-pulse:hover {
                animation: none;
                transform: scale(1.04);
              }
              .pulse-ring {
                animation: pulseRing 1.8s ease-out infinite;
              }
            `}</style>

            {/* Franja superior verde */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-3 flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-white" />
              <span className="text-white font-semibold text-sm tracking-wide uppercase">¡Cita confirmada!</span>
            </div>

            {/* Cuerpo */}
            <div className="bg-white px-6 py-6">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                {/* Texto */}
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">
                    {bookingDetails?.name ? `¡Hola ${bookingDetails.name}!` : "¡Tu cita está lista!"}
                  </h2>
                  {bookingDetails?.date && (
                    <p className="text-gray-600 mb-1">
                      <span className="font-medium text-gray-800">📅 {bookingDetails.date}</span>
                    </p>
                  )}
                  <p className="text-gray-500 text-sm mt-2">
                    Para <strong>completar el pago de $50</strong> y asegurar tu sesión,
                    te redirigiremos al WhatsApp oficial de Yani Pro Services.
                  </p>
                  <p className="text-gray-700 text-sm font-semibold mt-1">
                    +1 (432) 316-1650
                  </p>
                </div>

                {/* Botón WhatsApp con anillo pulsante */}
                <div className="flex-shrink-0 flex justify-center">
                  <div className="relative inline-flex items-center justify-center">
                    {/* Anillo pulsante */}
                    <span
                      className="pulse-ring absolute inset-0 rounded-full bg-green-400"
                      style={{ zIndex: 0 }}
                    />
                    <a
                      href={buildWhatsAppMessage()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="wa-btn-pulse relative z-10 inline-flex items-center gap-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold px-7 py-4 rounded-full shadow-lg transition-all duration-200 text-base"
                    >
                      <MessageCircle className="h-6 w-6" />
                      Abrir WhatsApp oficial
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#001A5E] mb-3">Sesión Pagada</h1>
          <p className="text-[#001A5E]/60">Reserva una sesión de 30 minutos por $50</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendly Widget */}
          <div className="lg:col-span-2">
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-[#001A5E] to-[#003399] text-white rounded-t-lg">
                <CardTitle>Selecciona tu Fecha y Hora</CardTitle>
                <CardDescription className="text-white/80">
                  Tu disponibilidad se sincroniza con tu Google Calendar
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-6">
                {/* Calendly Embed */}
                <div
                  className="calendly-inline-widget"
                  data-url="https://calendly.com/conversaconyani/30min"
                  style={{ minWidth: "320px", height: "630px" }}
                />
              </CardContent>
            </Card>
          </div>

          {/* Information Sidebar */}
          <div className="space-y-6">
            {/* Precio */}
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-900 flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Precio
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-blue-900 mb-2">$50 USD</p>
                <p className="text-sm text-blue-800">Por 30 minutos</p>
                <p className="text-xs text-blue-700 mt-3">
                  Si contratas nuestros servicios después, el monto pagado se descuenta del total.
                </p>
              </CardContent>
            </Card>

            {/* Información Importante */}
            <Card className="bg-[#F8F6F1] border-0">
              <CardHeader>
                <CardTitle className="text-[#001A5E] flex items-center gap-2">
                  <Info className="h-5 w-5" />
                  Información
                </CardTitle>
              </CardHeader>
              <CardContent className="text-[#001A5E]/70 space-y-3 text-sm">
                <div>
                  <p className="font-semibold text-[#001A5E] mb-1">✓ Confirmación</p>
                  <p>Recibirás email con los detalles de tu sesión</p>
                </div>
                <div>
                  <p className="font-semibold text-[#001A5E] mb-1">✓ Formato</p>
                  <p>La sesión será por videollamada</p>
                </div>
                <div>
                  <p className="font-semibold text-[#001A5E] mb-1">✓ Cancelación</p>
                  <p>24 horas antes para recibir reembolso</p>
                </div>
                <div>
                  <p className="font-semibold text-[#001A5E] mb-1">✓ Descuento</p>
                  <p>Si contratas un servicio, se descuenta de tu pago</p>
                </div>
              </CardContent>
            </Card>

            {/* Próximos Pasos */}
            <Alert className="bg-green-50 border-green-200">
              <Info className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800 text-sm">
                <strong>Después de reservar:</strong> Serás redirigido a Stripe para completar el pago de $50
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </div>
  );
}
