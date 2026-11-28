import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function ConsultaConfirmada() {
  const [location, setLocation] = useLocation();
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    // Extract session_id from URL
    const params = new URLSearchParams(window.location.search);
    const id = params.get("session_id");
    setSessionId(id);
  }, []);

  const { data: session, isLoading, error } = trpc.consultations.getBySessionId.useQuery(
    { sessionId: sessionId || "" },
    { enabled: !!sessionId }
  );

  if (!sessionId) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12 px-4 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-600">
              <AlertCircle className="w-5 h-5" />
              Error
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600 mb-4">No se encontró información de la sesión.</p>
            <Button onClick={() => setLocation("/consulta-pagada")} className="w-full">
              Volver a Agendar
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12 px-4 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Loader2 className="w-5 h-5 animate-spin" />
              Verificando Pago
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600">Por favor espera mientras verificamos tu pago...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !session) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12 px-4 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-600">
              <AlertCircle className="w-5 h-5" />
              Error al Verificar
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600 mb-4">No pudimos verificar tu pago. Por favor intenta de nuevo.</p>
            <Button onClick={() => setLocation("/consulta-pagada")} className="w-full">
              Volver a Agendar
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const isSuccessful = session.paymentStatus === "paid";
  const consultationDate = session.metadata?.consultationTime
    ? new Date(parseInt(session.metadata.consultationTime)).toLocaleString("es-ES", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "Fecha no disponible";

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {isSuccessful ? (
          <>
            {/* Success Card */}
            <Card className="border-2 border-green-200 bg-green-50 mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-700">
                  <CheckCircle className="w-6 h-6" />
                  ¡Pago Confirmado!
                </CardTitle>
                <CardDescription className="text-green-600">Tu consulta ha sido agendada exitosamente</CardDescription>
              </CardHeader>
            </Card>

            {/* Consultation Details */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Detalles de tu Consulta</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-slate-600">Servicio</p>
                  <p className="text-lg font-semibold text-slate-900">{session.metadata?.service || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Fecha y Hora</p>
                  <p className="text-lg font-semibold text-slate-900">{consultationDate}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Monto Pagado</p>
                  <p className="text-lg font-semibold text-green-700">
                    ${(session.amountTotal ? session.amountTotal / 100 : 50).toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Email de Confirmación</p>
                  <p className="text-lg font-semibold text-slate-900">{session.metadata?.clientEmail || "N/A"}</p>
                </div>
              </CardContent>
            </Card>

            {/* Next Steps */}
            <Alert className="border-blue-200 bg-blue-50 mb-6">
              <AlertCircle className="h-4 w-4 text-blue-600" />
              <AlertDescription className="text-blue-900">
                <strong>Próximos pasos:</strong> Recibirás un correo de confirmación con los detalles de tu consulta. 
                Si contratas un servicio con nosotros después, se descuenta el monto de $50 del costo total.
              </AlertDescription>
            </Alert>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button onClick={() => setLocation("/")} className="w-full bg-amber-600 hover:bg-amber-700 text-white py-6">
                Volver al Inicio
              </Button>
              <Button
                onClick={() => setLocation("/contacto")}
                variant="outline"
                className="w-full py-6"
              >
                Contactar con Preguntas
              </Button>
            </div>
          </>
        ) : (
          <>
            {/* Failed Payment Card */}
            <Card className="border-2 border-red-200 bg-red-50 mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-700">
                  <AlertCircle className="w-6 h-6" />
                  Pago Pendiente o Rechazado
                </CardTitle>
                <CardDescription className="text-red-600">
                  Tu pago no se completó correctamente
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Retry Section */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>¿Qué sucedió?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-600">
                  Tu pago no se procesó correctamente. Esto puede ocurrir por:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-600">
                  <li>Fondos insuficientes en tu tarjeta</li>
                  <li>Tarjeta expirada o bloqueada</li>
                  <li>Información incorrecta de la tarjeta</li>
                  <li>Problemas de conexión durante el pago</li>
                </ul>
                <p className="text-slate-600 mt-4">
                  Por favor intenta de nuevo o contacta con nosotros si necesitas ayuda.
                </p>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                onClick={() => setLocation("/consulta-pagada")}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white py-6"
              >
                Intentar de Nuevo
              </Button>
              <Button
                onClick={() => setLocation("/contacto")}
                variant="outline"
                className="w-full py-6"
              >
                Contactar Soporte
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
