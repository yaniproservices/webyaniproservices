/**
 * Consulado Cubano (Washington) Page — Yani Pro Services & Travel
 * Design: "Puente Dorado" — Servicios con botones WhatsApp individuales
 * NOTA: Ya no se hace prórroga de pasaporte en el consulado cubano
 */
import { BookOpen, FileText, Stamp, CreditCard, Shield, HelpCircle, MessageCircle, PenTool, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import Layout from "@/components/Layout";
import CTASection from "@/components/CTASection";
const WHATSAPP_NUMBER = "14323161650";

const servicios = [
  {
    icon: BookOpen,
    title: "Pasaportes",
    description: "Emisión de pasaportes nuevos y renovaciones. Te ayudo con toda la documentación necesaria para que tu cita sea exitosa.",
    whatsappMessage: "Hola Yanieris 👋 Quiero saber más sobre el trámite de pasaporte cubano en Washington.",
  },
  {
    icon: FileText,
    title: "Poderes notariales",
    description: "Preparación de poderes para trámites en Cuba: compraventa, herencias, gestiones autorizadas y otros asuntos.",
    whatsappMessage: "Hola Yanieris 👋 Quiero saber más sobre la preparación de poderes notariales para Cuba.",
  },
  {
    icon: Stamp,
    title: "Legalizaciones",
    description: "Legalización de documentos para uso en Cuba o en el exterior.",
    whatsappMessage: "Hola Yanieris 👋 Quiero saber más sobre la legalización de documentos cubanos.",
  },
  {
    icon: CreditCard,
    title: "Actas y certificados",
    description: "Solicitud de actas de nacimiento, matrimonio, defunción y otros certificados del registro civil cubano.",
    whatsappMessage: "Hola Yanieris 👋 Quiero saber más sobre la solicitud de actas y certificados cubanos.",
  },
  {
    icon: Shield,
    title: "Otros trámites consulares",
    description: "Inscripciones, renuncias, autorizaciones de viaje y demás gestiones ante el consulado cubano en Washington.",
    whatsappMessage: "Hola Yanieris 👋 Quiero saber más sobre un trámite en el consulado cubano de Washington.",
  },
  {
    icon: HelpCircle,
    title: "¿Tu trámite no está en la lista?",
    description: "Cuéntame qué necesitas y te oriento sobre cómo preparar tu documentación.",
    whatsappMessage: "Hola Yanieris 👋 Tengo un trámite del consulado cubano y quiero saber si me puedes ayudar.",
  },
];

function getWhatsAppLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function ConsuladoCubano() {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="gold-line mb-6" />
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Consulado cubano{" "}
                <span className="text-[#F1BB4C]">en Washington</span>
              </h1>
              <p className="text-lg text-[#001A5E]/70 mb-6 max-w-lg">
                Los trámites consulares cubanos pueden ser confusos y cambiar sin previo aviso. Yo me mantengo al día con los requisitos actuales para que tú no tengas que preocuparte.
              </p>
              <p className="text-base text-[#001A5E]/50 italic">
                Sé lo importante que es tener tus documentos en orden, especialmente cuando se trata de tu familia en Cuba. Trabajo con cuidado y urgencia.
              </p><div className="mt-8 flex flex-wrap gap-4">
  <a
    href="/pasaportes.html"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center justify-center rounded-xl bg-[#F1BB4C] px-6 py-3.5 text-sm font-bold text-[#001A5E] shadow-md transition hover:bg-[#e0aa3b]"
  >
    Rastrear mi Pasaporte
  </a>
</div>
            </div>
            <div className="relative">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663641708208/9vRwaTRnR3K25JhGjbxgdk/hero-cuba-QdFVDfvpfCrE6232vMrQWh.webp"
                alt="Embajada de Cuba en Washington"
                className="w-full rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-4 -right-4 w-20 h-20 border-b-4 border-r-4 border-[#F1BB4C] rounded-br-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Services with WhatsApp buttons */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <span className="gold-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Trámites que gestiono
            </h2>
            <p className="text-[#001A5E]/60 text-lg max-w-2xl mx-auto">
              Preparo tu documentación y te guío en el proceso para que todo esté listo cuando vayas al consulado.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {servicios.map((servicio, index) => (
              <div
                key={index}
                className="bg-[#F8F6F1] rounded-xl p-6 md:p-8 border border-[#001A5E]/5 hover:border-[#F1BB4C]/30 transition-colors"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-11 h-11 rounded-lg bg-[#001A5E]/5 flex items-center justify-center shrink-0">
                    <servicio.icon size={22} className="text-[#001A5E]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{servicio.title}</h3>
                    <p className="text-[#001A5E]/60 text-[15px] leading-relaxed">
                      {servicio.description}
                    </p>
                  </div>
                </div>
                <div className="ml-0 md:ml-15">
                  <a
                    href={getWhatsAppLink(servicio.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary !py-2.5 !px-5 text-sm no-underline inline-flex"
                  >
                    <MessageCircle size={16} />
                    Tramitar Ahora
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Private document signing access */}
      <section className="section-padding bg-[#001A5E] text-white">
        <div className="container">
          <div className="mx-auto grid max-w-5xl gap-8 rounded-3xl border border-white/10 bg-white/5 p-7 shadow-2xl backdrop-blur-sm md:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F1BB4C] text-[#001A5E]">
                <PenTool size={23} />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#F1BB4C]">Acceso privado</p>
                <h2 className="mt-2 text-2xl font-bold text-white md:text-3xl">Firma de documentos</h2>
                <p className="mt-3 max-w-2xl leading-relaxed text-white/70">
                  ¿Recibió una solicitud para firmar o completar documentos de su trámite? Introduzca el código de 5 dígitos que le enviemos para continuar.
                </p>
              </div>
            </div>
            <Link href="/firma" className="btn-primary shrink-0 justify-center no-underline">
              Firmar documentos <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Important Note */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl p-8 md:p-12 border border-[#001A5E]/5 shadow-sm">
              <span className="gold-line mb-6" />
              <h2 className="text-2xl md:text-3xl font-bold mb-6">
                Información importante
              </h2>
              <div className="space-y-4 text-[#001A5E]/70">
                <p>
                  El consulado cubano en Washington tiene requisitos específicos que cambian con frecuencia. Me mantengo actualizada con las últimas disposiciones para asegurarme de que tu documentación cumpla con todo lo necesario.
                </p>
                <p>
                  Mi servicio incluye la preparación completa de tu expediente: formularios, fotos, documentos de soporte y verificación de requisitos vigentes. Así cuando llegues a tu cita, todo estará en orden.
                </p>
                <p className="font-medium text-[#001A5E]">
                  Si tienes dudas sobre qué necesitas para tu trámite específico, contáctame. Te oriento sin compromiso.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="pb-12">
        <div className="container">
          <div className="max-w-4xl mx-auto bg-[#001A5E]/5 rounded-xl p-6 md:p-8 border border-[#001A5E]/10">
            <p className="text-[#001A5E]/70 text-sm leading-relaxed text-center">
              <strong className="text-[#001A5E]">Nota:</strong> Yani Pro Services & Travel ofrece acompañamiento y preparación de documentación para trámites consulares. <strong>No brinda asesoría legal de abogado.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="¿Necesitas un trámite en el consulado cubano?"
        subtitle="Escríbeme y te explico exactamente qué documentos necesitas y cómo prepararlos."
      />
    </Layout>
  );
}
