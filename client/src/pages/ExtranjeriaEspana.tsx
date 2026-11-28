/**
 * Extranjería España Page — Yani Pro Services & Travel
 * Design: "Puente Dorado" — Servicios específicos con botones WhatsApp individuales
 * Incluye mención de abogados extranjeristas
 */
import { GraduationCap, Users, Home, ClipboardList, HelpCircle, Scale, MessageCircle } from "lucide-react";
import Layout from "@/components/Layout";
import CTASection from "@/components/CTASection";

const WHATSAPP_NUMBER = "14323161650";

const tramites = [
  {
    icon: GraduationCap,
    title: "Visa de Estudios",
    description: "Para venir a estudiar a España. Se presenta en el consulado español que te corresponde según tu lugar de residencia (tu demarcación consular), desde cualquier país.",
    whatsappMessage: "Hola Yanieris 👋 Quiero saber más sobre la visa de estudios para España.",
  },
  {
    icon: Users,
    title: "Visa de Residencia para Hijos de Padre o Madre de Origen Español",
    description: "Para hijos de padre o madre español de origen que quieren tramitar su residencia en España.",
    whatsappMessage: "Hola Yanieris 👋 Quiero saber más sobre la residencia para hijos de padre/madre de origen español.",
  },
  {
    icon: Home,
    title: "Visa de Residencia Familiar",
    description: "Para residir en España junto a tu familiar o reunirte con quien ya vive allí.",
    whatsappMessage: "Hola Yanieris 👋 Quiero saber más sobre la visa de residencia familiar para España.",
  },
  {
    icon: ClipboardList,
    title: "Inscripción Consular",
    description: "Para inscribirte en el registro del consulado español que te corresponde según tu lugar de residencia y mantener tu situación en regla.",
    whatsappMessage: "Hola Yanieris 👋 Quiero saber más sobre la inscripción consular.",
  },
  {
    icon: HelpCircle,
    title: "¿Tu trámite no está en la lista?",
    description: "Seguro puedo ayudarte. Cuéntame tu caso y te oriento con lo que necesitas.",
    whatsappMessage: "Hola Yanieris 👋 Tengo un trámite de extranjería de España y quiero saber si me puedes ayudar.",
  },
];

function getWhatsAppLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function ExtranjeriaEspana() {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <span className="gold-line mb-6" />
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Trámites de extranjería{" "}
                <span className="text-[#F1BB4C]">en España</span>
              </h1>
              <p className="text-lg text-[#001A5E]/70 mb-6 max-w-lg">
                Tus trámites para estudiar, residir o reunirte con tu familia en España, explicados claro y acompañados paso a paso.
              </p>
              <p className="text-base text-[#001A5E]/50 italic">
                España tiene sus propios plazos y requisitos. Conozco el sistema y te guío para que no pierdas tiempo ni oportunidades.
              </p>
            </div>
            <div className="order-1 lg:order-2 relative">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663641708208/9vRwaTRnR3K25JhGjbxgdk/hero-spain-L4wDBkL9L9mi28FwKfoLEn.webp"
                alt="Consulado de España — Trámites de extranjería"
                className="w-full rounded-2xl shadow-lg"
              />
              <div className="absolute -top-4 -right-4 w-20 h-20 border-t-4 border-r-4 border-[#F1BB4C] rounded-tr-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Trámites Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <span className="gold-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Servicios de extranjería
            </h2>
            <p className="text-[#001A5E]/60 text-lg max-w-2xl mx-auto">
              Encuentra tu trámite, entiende para qué sirve y escríbeme para prepararlo contigo.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {tramites.map((tramite, index) => (
              <div
                key={index}
                className="bg-[#F8F6F1] rounded-xl p-6 md:p-8 border border-[#001A5E]/5 hover:border-[#F1BB4C]/30 transition-colors"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-11 h-11 rounded-lg bg-[#001A5E]/5 flex items-center justify-center shrink-0">
                    <tramite.icon size={22} className="text-[#001A5E]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{tramite.title}</h3>
                    <p className="text-[#001A5E]/60 text-[15px] leading-relaxed">
                      {tramite.description}
                    </p>
                  </div>
                </div>
                <div className="ml-0 md:ml-15">
                  <a
                    href={getWhatsAppLink(tramite.whatsappMessage)}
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

      {/* Abogados Section */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl p-8 md:p-12 border border-[#001A5E]/5 shadow-sm text-center">
              <div className="w-14 h-14 rounded-full bg-[#001A5E]/5 flex items-center justify-center mx-auto mb-6">
                <Scale size={28} className="text-[#001A5E]" />
              </div>
              <span className="gold-line mx-auto mb-6" />
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                ¿Tu caso requiere un abogado?
              </h2>
              <p className="text-[#001A5E]/70 text-lg mb-6 max-w-xl mx-auto">
                Si tu situación requiere la intervención de un abogado de extranjería, podemos referirte a profesionales especializados con quienes colaboramos. Nosotros nos encargamos de la preparación de tu documentación.
              </p>
              <a
                href={getWhatsAppLink("Hola Yanieris 👋 Me interesa programar una cita con un abogado extranjerista para mi caso en España.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary no-underline inline-flex"
              >
                <MessageCircle size={18} />
                Solicitar cita con abogado
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="pb-12">
        <div className="container">
          <div className="max-w-4xl mx-auto bg-[#001A5E]/5 rounded-xl p-6 md:p-8 border border-[#001A5E]/10">
            <p className="text-[#001A5E]/70 text-sm leading-relaxed text-center">
              <strong className="text-[#001A5E]">Nota:</strong> Yani Pro Services & Travel ofrece acompañamiento y preparación de documentación para trámites de extranjería en España. <strong>No brinda asesoría legal de abogado.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="¿Necesitas gestionar un trámite en España?"
        subtitle="Cuéntame tu situación y te oriento sobre los pasos a seguir. Sin compromiso."
      />
    </Layout>
  );
}
