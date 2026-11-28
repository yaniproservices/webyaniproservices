/**
 * Mociones Pro Se Page — Yani Pro Services & Travel
 * Design: "Puente Dorado" — Warm, trust-building
 * IMPORTANTE: Todo el lenguaje deja claro que el cliente decide, Yani solo prepara documentación.
 */
import { MessageCircle, CheckCircle, ClipboardList } from "lucide-react";
import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import CTASection from "@/components/CTASection";
import DisclaimerModal from "@/components/DisclaimerModal";

const WHATSAPP_NUMBER = "14323161650";
const WHATSAPP_MESSAGE = "Hola Yanieris 👋 Quiero saber más sobre la preparación de documentación para mi moción pro se.";

const esParaTi = [
  "Decidiste llevar tu caso por tu cuenta (pro se) y quieres entregar tus papeles bien presentados.",
  "El formato, el orden y los documentos te tienen dando vueltas.",
  "Quieres que tu paquete se vea completo, claro y profesional al momento de presentarlo.",
];

const queIncluye = [
  "Preparación y organización de la documentación de la moción que tú decides presentar.",
  "Formato ordenado y presentación limpia de tu paquete.",
  "Revisión de que esté completo y legible antes de que lo entregues.",
  "Acompañamiento cercano para que no te sientas solo en el proceso.",
];

const pasos = [
  {
    number: "01",
    text: "Me cuentas qué moción vas a presentar (la decisión es tuya).",
  },
  {
    number: "02",
    text: "Reunimos y organizamos tu documentación, paso a paso.",
  },
  {
    number: "03",
    text: "Preparo tu paquete ordenado y completo.",
  },
  {
    number: "04",
    text: "Tú lo revisas y lo presentas — con todo en regla.",
  },
];

export default function MocionesProSe() {
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  useEffect(() => {
    // Mostrar el modal al cargar la página
    setShowDisclaimer(true);
  }, []);

  return (
    <>
      <DisclaimerModal
        isOpen={showDisclaimer}
        onClose={() => setShowDisclaimer(false)}
        title="Aviso Legal Importante"
      />
      <Layout>
      {/* Hero with Image */}
      <section className="relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663641708208/9vRwaTRnR3K25JhGjbxgdk/hero-mociones-W9mt3j9edW8ihJSmZdMCKm.webp"
            alt="Documentos legales organizados profesionalmente"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#001A5E]/85 via-[#001A5E]/70 to-[#001A5E]/40" />
        </div>

        {/* Content */}
        <div className="relative container py-20 md:py-28 lg:py-32">
          <div className="max-w-2xl">
            <span className="block w-12 h-1 bg-[#F1BB4C] mb-6 rounded-full" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Mociones Pro Se
            </h1>
            <p className="text-xl md:text-2xl font-[Playfair_Display] text-white/90 mb-4">
              ¿Te representas a ti mismo y el papeleo de tu moción te abruma?
            </p>
            <p className="text-lg text-white/75 max-w-xl">
              Te ayudo a preparar y organizar tu documentación para que la presentes con todo en orden — y tú siempre al mando de tu caso.
            </p>
          </div>
        </div>
      </section>

      {/* ¿Esto es para ti? */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <span className="gold-line mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold">¿Esto es para ti?</h2>
              <p className="text-[#001A5E]/60 mt-3 text-lg">Esto es para ti si:</p>
            </div>

            <div className="space-y-4">
              {esParaTi.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 bg-white rounded-xl p-6 border border-[#001A5E]/5"
                >
                  <div className="w-8 h-8 rounded-full bg-[#F1BB4C]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle size={18} className="text-[#F1BB4C]" />
                  </div>
                  <p className="text-[#001A5E]/80 text-base">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Qué incluye */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <span className="gold-line mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold">Qué incluye</h2>
            </div>

            <div className="space-y-4">
              {queIncluye.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 bg-[#F8F6F1] rounded-xl p-6 border border-[#001A5E]/5"
                >
                  <div className="w-8 h-8 rounded-full bg-[#001A5E]/5 flex items-center justify-center shrink-0 mt-0.5">
                    <ClipboardList size={18} className="text-[#001A5E]" />
                  </div>
                  <p className="text-[#001A5E]/80 text-base">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <span className="gold-line mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold">Cómo funciona</h2>
            </div>

            <div className="space-y-6">
              {pasos.map((paso) => (
                <div
                  key={paso.number}
                  className="flex items-start gap-5"
                >
                  <span className="text-4xl font-bold text-[#F1BB4C]/30 font-[Playfair_Display] leading-none shrink-0">
                    {paso.number}
                  </span>
                  <p className="text-[#001A5E]/80 text-lg pt-1">{paso.text}</p>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="text-center mt-12">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary no-underline inline-flex text-base"
              >
                <MessageCircle size={18} />
                Tramitar Ahora
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer — BIEN VISIBLE */}
      <section className="pb-12">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="bg-[#001A5E] rounded-xl p-8 text-center">
              <p className="text-white/90 text-sm md:text-base leading-relaxed">
                <strong className="text-[#F1BB4C]">Aviso importante:</strong>{" "}
                Yani Pro Services & Travel ofrece únicamente la preparación y organización de documentación para personas que se representan a sí mismas (pro se). No brinda asesoría legal de abogado, no representa a clientes ante ninguna corte o agencia, y no decide ni recomienda qué presentar ni qué argumentar. Todas las decisiones sobre tu caso son tuyas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="¿Necesitas ayuda con tu documentación?"
        subtitle="Escríbeme y te cuento cómo puedo ayudarte a organizar tu paquete."
      />
    </Layout>
    </>
  );
}
