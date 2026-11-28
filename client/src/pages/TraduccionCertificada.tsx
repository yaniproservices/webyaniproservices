/**
 * Traducción Certificada ATA — Yani Pro Services & Travel
 * Traducciones certificadas por miembro ATA para USCIS y trámites migratorios
 * Optimizada para SEO y visibilidad en Google
 */
import { Link } from "wouter";
import { ArrowRight, CheckCircle, Clock, Shield, FileText, Globe, Languages, Award } from "lucide-react";
import Layout from "@/components/Layout";

const benefits = [
  {
    icon: Award,
    title: "Certificación ATA",
    description: "Traducciones preparadas siguiendo los estándares de la American Translators Association, aceptadas por USCIS.",
  },
  {
    icon: Shield,
    title: "Aceptadas por USCIS",
    description: "Cada traducción incluye la declaración jurada del traductor certificado, requerida por las agencias federales.",
  },
  {
    icon: Clock,
    title: "Entrega Rápida",
    description: "Tiempos de entrega ajustados a tus plazos. Servicio estándar y expedito disponibles.",
  },
  {
    icon: Globe,
    title: "Español ↔ Inglés",
    description: "Especialización en el par de idiomas más solicitado en trámites migratorios y consulares.",
  },
];

const documentTypes = [
  {
    title: "Documentos de Identidad",
    description: "Traducciones precisas de documentos personales requeridos en peticiones familiares y ajuste de estatus.",
    items: [
      "Actas de nacimiento",
      "Actas de matrimonio y divorcio",
      "Pasaportes y documentos de identidad",
      "Actas de defunción",
    ],
  },
  {
    title: "Documentos Académicos y Laborales",
    description: "Traducciones de credenciales educativas y laborales para peticiones de empleo y visas.",
    items: [
      "Diplomas y títulos universitarios",
      "Transcripciones académicas",
      "Cartas de empleo y contratos",
      "Certificados de experiencia laboral",
    ],
  },
  {
    title: "Documentos Legales y Judiciales",
    description: "Traducciones de resoluciones, sentencias y documentos notariales con validez ante autoridades migratorias.",
    items: [
      "Sentencias judiciales",
      "Poderes notariales",
      "Documentos policiales y penales",
      "Contratos y escrituras",
    ],
  },
];

const faqs = [
  {
    question: "¿Qué es una traducción certificada ATA?",
    answer: "Una traducción certificada ATA es aquella que incluye una declaración jurada firmada por un traductor que cumple con los estándares de la American Translators Association. USCIS y otras agencias federales exigen este tipo de traducción para todos los documentos en idioma extranjero presentados en solicitudes migratorias.",
  },
  {
    question: "¿USCIS acepta estas traducciones?",
    answer: "Sí. USCIS requiere que toda traducción de documentos extranjeros esté acompañada de una certificación del traductor que declare su competencia y la exactitud de la traducción. Nuestras traducciones cumplen con este requisito y son aceptadas en formularios como I-130, I-485, I-751, N-400 y más.",
  },
  {
    question: "¿Cuánto tiempo tarda la traducción?",
    answer: "El tiempo estándar es de 2 a 4 días hábiles por documento, dependiendo de la extensión y complejidad. Ofrecemos servicio expedito (24-48 horas) para casos urgentes. Contáctanos para coordinar los plazos según tu fecha de presentación.",
  },
  {
    question: "¿Qué idiomas manejan?",
    answer: "Nos especializamos en el par Español ↔ Inglés, que es el más demandado en trámites migratorios para USCIS, el Consulado Cubano y trámites de Extranjería en España. Para otros idiomas, contáctanos para evaluar disponibilidad.",
  },
  {
    question: "¿Puedo enviar los documentos por correo electrónico?",
    answer: "Sí. Puedes enviarnos una copia escaneada de alta calidad por correo electrónico o WhatsApp. La traducción certificada te será entregada en formato digital (PDF) con la declaración jurada incluida, lista para adjuntar a tu solicitud de USCIS.",
  },
  {
    question: "¿La traducción incluye notarización?",
    answer: "Sí, nuestras traducciones certificadas incluyen notarización. Cada documento traducido lleva la firma y sello de Notary Public, además de la declaración jurada del traductor, lo que garantiza su aceptación tanto por USCIS como por cualquier otra agencia federal o estatal que lo requiera.",
  },
];

export default function TraduccionCertificada() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="section-padding overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="gold-line mb-6" />
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Traducción Certificada{" "}
                <span className="text-[#F1BB4C]">ATA</span>
              </h1>
              <p className="text-lg text-[#001A5E]/70 mb-4 max-w-lg leading-relaxed">
                Traducciones certificadas para USCIS y trámites migratorios. Cada documento incluye la declaración jurada del traductor, cumpliendo con todos los requisitos federales.
              </p>
              <p className="text-sm text-[#001A5E]/50 italic mb-6">
                Español ↔ Inglés · Aceptadas por USCIS · Entrega rápida
              </p>
              <a
                href="https://wa.me/14323161650?text=Hola%20Yanieris%20%F0%9F%91%8B%20Necesito%20una%20traducci%C3%B3n%20certificada%20ATA%20para%20mi%20tr%C3%A1mite%20migratorio."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary no-underline inline-flex items-center gap-2"
              >
                Solicitar Traducción
                <ArrowRight size={18} />
              </a>
            </div>
            <div className="relative">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663641708208/9vRwaTRnR3K25JhGjbxgdk/hero-traduccion-certificada-Uyn4Bm84RbxmKiJv3aNQGC.webp"
                alt="Traducción certificada ATA para USCIS"
                className="w-full rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-4 -left-4 w-20 h-20 border-b-4 border-l-4 border-[#F1BB4C] rounded-bl-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#001A5E]">
              ¿Por qué elegir nuestras traducciones?
            </h2>
            <p className="text-[#001A5E]/60 text-lg max-w-2xl mx-auto">
              USCIS rechaza documentos con traducciones incorrectas o incompletas. Asegura tu caso desde el principio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-[#F8F6F1] rounded-xl p-8 border border-[#001A5E]/5 hover:border-[#F1BB4C]/40 hover:shadow-lg hover:shadow-[#F1BB4C]/5 transition-all duration-300 card-hover-lift"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#F1BB4C]/20 to-[#F1BB4C]/10 flex items-center justify-center mb-4">
                  <benefit.icon size={24} className="text-[#F1BB4C]" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-[#001A5E]">
                  {benefit.title}
                </h3>
                <p className="text-[#001A5E]/70 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Document Types Section */}
      <section id="documentos" className="section-padding bg-[#F8F6F1]">
        <div className="container">
          <div className="text-center mb-12 md:mb-16">
            <span className="gold-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#001A5E]">
              Documentos que traducimos
            </h2>
            <p className="text-[#001A5E]/60 text-lg max-w-2xl mx-auto">
              Todos los documentos requeridos por USCIS en peticiones familiares, ajuste de estatus, naturalización y más.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {documentTypes.map((doc, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 border border-[#001A5E]/5 hover:border-[#F1BB4C]/40 hover:shadow-lg hover:shadow-[#F1BB4C]/5 transition-all duration-300 card-hover-lift"
              >
                <h3 className="text-xl font-bold mb-3 text-[#001A5E]">
                  {doc.title}
                </h3>
                <p className="text-[#001A5E]/70 text-base mb-6 leading-relaxed">
                  {doc.description}
                </p>
                <ul className="space-y-2">
                  {doc.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-2">
                      <CheckCircle size={18} className="text-[#F1BB4C] flex-shrink-0 mt-0.5" />
                      <span className="text-[#001A5E]/80 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#001A5E]">
              Proceso Simple en 4 Pasos
            </h2>
            <p className="text-[#001A5E]/60 text-lg max-w-2xl mx-auto">
              Desde que nos envías el documento hasta que recibes tu traducción certificada lista para USCIS.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Envía el documento", desc: "Comparte una copia escaneada por WhatsApp o correo electrónico" },
              { step: "2", title: "Cotización", desc: "Te enviamos el costo y tiempo estimado de entrega" },
              { step: "3", title: "Traducción", desc: "Preparamos la traducción fiel y completa del documento" },
              { step: "4", title: "Entrega certificada", desc: "Recibes el PDF con la declaración jurada del traductor incluida" },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-gradient-to-br from-[#F1BB4C]/20 to-[#F1BB4C]/10 rounded-xl p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#F1BB4C] text-[#001A5E] font-bold flex items-center justify-center mx-auto mb-4 text-lg">
                    {item.step}
                  </div>
                  <h3 className="font-bold text-[#001A5E] mb-2">{item.title}</h3>
                  <p className="text-[#001A5E]/70 text-sm">{item.desc}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-[#F1BB4C]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USCIS Info Banner */}
      <section className="py-10 bg-[#001A5E]">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center gap-6 max-w-4xl mx-auto">
            <div className="w-14 h-14 rounded-full bg-[#F1BB4C]/20 flex items-center justify-center flex-shrink-0">
              <Languages size={28} className="text-[#F1BB4C]" />
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-[#F8F6F1] font-bold text-lg mb-1">Requisito oficial de USCIS</h3>
              <p className="text-[#F8F6F1]/70 text-sm leading-relaxed">
                Según las instrucciones de USCIS, todos los documentos en idioma extranjero deben ir acompañados de una traducción completa al inglés, junto con la certificación del traductor que confirme su competencia y la exactitud de la traducción. Sin este requisito, tu caso puede ser devuelto o rechazado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-[#F8F6F1]">
        <div className="container">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#001A5E]">
              Preguntas Frecuentes
            </h2>
            <p className="text-[#001A5E]/60 text-lg max-w-2xl mx-auto">
              Todo lo que necesitas saber sobre traducciones certificadas para USCIS.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group bg-white rounded-lg border border-[#001A5E]/10 overflow-hidden hover:border-[#F1BB4C]/40 transition-all duration-300"
              >
                <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-[#F8F6F1] transition-colors">
                  <h3 className="font-bold text-[#001A5E] text-lg pr-4">{faq.question}</h3>
                  <ArrowRight
                    size={20}
                    className="text-[#F1BB4C] group-open:rotate-90 transition-transform flex-shrink-0"
                  />
                </summary>
                <div className="px-6 pb-6 text-[#001A5E]/70 leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-[#001A5E] to-[#001A5E]/90 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-[#F1BB4C]" />
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-[#F1BB4C]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#F1BB4C]/5 rounded-full blur-3xl" />

        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold !text-[#F8F6F1] mb-4">
              ¿Necesitas una traducción para tu caso?
            </h2>
            <p className="text-[#F8F6F1]/80 text-lg mb-8">
              Envíanos el documento hoy y recibe tu traducción certificada lista para presentar ante USCIS.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="https://wa.me/14323161650?text=Hola%20Yanieris%20%F0%9F%91%8B%20Necesito%20una%20traducci%C3%B3n%20certificada%20ATA%20para%20mi%20tr%C3%A1mite%20migratorio."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary no-underline inline-flex items-center justify-center gap-2"
              >
                Solicitar por WhatsApp
                <ArrowRight size={18} />
              </a>
              <Link
                href="/contacto"
                className="no-underline inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-[#F8F6F1]/40 text-[#F8F6F1] font-semibold rounded-xl hover:border-[#F8F6F1]/70 hover:bg-[#F8F6F1]/10 transition-all duration-200"
              >
                Formulario de contacto
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
