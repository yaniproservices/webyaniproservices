/**
 * Notary Public & Apostillas Page — Yani Pro Services & Travel
 * Página profesional de servicios de notarización y apostillas
 * Optimizada para SEO y visibilidad en Google
 */
import { Link } from "wouter";
import { ArrowRight, CheckCircle, Clock, Shield, FileCheck, Globe } from "lucide-react";
import Layout from "@/components/Layout";

const benefits = [
  {
    icon: Shield,
    title: "Documentos Auténticos",
    description: "Certificamos la autenticidad de tus documentos con validez legal internacional.",
  },
  {
    icon: Clock,
    title: "Proceso Rápido",
    description: "Notarización y apostillas completadas en el menor tiempo posible.",
  },
  {
    icon: FileCheck,
    title: "Documentación Completa",
    description: "Preparamos toda la documentación necesaria para trámites internacionales.",
  },
  {
    icon: Globe,
    title: "Reconocimiento Internacional",
    description: "Tus documentos serán reconocidos en más de 180 países con la apostilla.",
  },
];

const services = [
  {
    title: "Notarización de Documentos",
    description: "Certificamos la autenticidad de firmas y documentos ante testigos. Ideal para poderes, contratos, affidávits y más.",
    items: ["Poderes notariales", "Affidávits", "Contratos", "Certificados de autenticidad"],
  },
  {
    title: "Apostillas",
    description: "Obtenemos la apostilla de La Haya para dar validez internacional a tus documentos.",
    items: ["Apostillas de documentos públicos", "Apostillas de certificados", "Apostillas de diplomas", "Apostillas de sentencias"],
  },
  {
    title: "Servicios Combinados",
    description: "Notarización + Apostilla en un solo proceso para máxima eficiencia.",
    items: ["Documentos notarizados y apostillados", "Gestión completa del trámite", "Entrega rápida"],
  },
];

const faqs = [
  {
    question: "¿Cuál es la diferencia entre notarización y apostilla?",
    answer: "La notarización certifica la autenticidad de una firma o documento ante un Notary Public. La apostilla es un certificado que valida la autenticidad de un documento público para uso internacional, reconocido en más de 180 países bajo la Convención de La Haya.",
  },
  {
    question: "¿Cuánto tiempo tarda el proceso de apostilla?",
    answer: "La notarización se realiza en el mismo momento. La apostilla típicamente tarda entre 3 a 5 semanas, dependiendo del volumen de solicitudes y del estado. Ofrecemos servicios expeditos si necesitas mayor rapidez.",
  },
  {
    question: "¿Qué documentos puedo apostillar?",
    answer: "Puedes apostillar documentos públicos como certificados de nacimiento, matrimonio, defunción, diplomas, sentencias judiciales, documentos notariales y más. Contáctanos para verificar si tu documento específico puede ser apostillado.",
  },
  {
    question: "¿Es válida la apostilla en todos los países?",
    answer: "Sí, la apostilla de La Haya es reconocida en más de 180 países que son signatarios de la Convención de La Haya de 1961. Sin embargo, algunos países pueden tener requisitos adicionales.",
  },
  {
    question: "¿Puedo hacer la notarización en línea?",
    answer: "Ofrecemos notarización presencial en nuestra oficina. Para consultas sobre opciones remotas, contáctanos directamente.",
  },
];

export default function NotaryPublic() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="section-padding overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="gold-line mb-6" />
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Notary Public &{" "}
                <span className="text-[#F1BB4C]">Apostillas</span>
              </h1>
              <p className="text-lg text-[#001A5E]/70 mb-6 max-w-lg">
                Servicios profesionales de notarización y apostillas para dar validez legal internacional a tus documentos. Rápido, confiable y reconocido en más de 180 países.
              </p>
              <Link
                href="/contacto"
                className="btn-primary no-underline inline-flex items-center gap-2"
              >
                Tramitar Ahora
                <ArrowRight size={18} />
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663641708208/9vRwaTRnR3K25JhGjbxgdk/hero-notary-public-FpbfwLQFAARyQz2GRDmsJ8.webp"
                alt="Notarización de documentos y apostillas"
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              ¿Por qué elegirnos?
            </h2>
            <p className="text-[#001A5E]/60 text-lg max-w-2xl mx-auto">
              Somos especialistas en notarización y apostillas con años de experiencia garantizando la validez legal de tus documentos.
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

      {/* Services Section */}
      <section id="servicios" className="section-padding bg-[#F8F6F1]">
        <div className="container">
          <div className="text-center mb-12 md:mb-16">
            <span className="gold-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Nuestros Servicios
            </h2>
            <p className="text-[#001A5E]/60 text-lg max-w-2xl mx-auto">
              Ofrecemos soluciones completas en notarización y apostillas para todos tus necesidades.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 border border-[#001A5E]/5 hover:border-[#F1BB4C]/40 hover:shadow-lg hover:shadow-[#F1BB4C]/5 transition-all duration-300 card-hover-lift"
              >
                <h3 className="text-xl font-bold mb-3 text-[#001A5E]">
                  {service.title}
                </h3>
                <p className="text-[#001A5E]/70 text-base mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.items.map((item, itemIndex) => (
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Proceso Simple y Rápido
            </h2>
            <p className="text-[#001A5E]/60 text-lg max-w-2xl mx-auto">
              Desde la consulta inicial hasta la entrega de tus documentos apostillados.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Consulta", desc: "Contacta con nosotros y describe tus necesidades" },
              { step: "2", title: "Preparación", desc: "Preparamos tu documentación y recopilamos lo necesario" },
              { step: "3", title: "Notarización", desc: "Realizamos la notarización ante testigos" },
              { step: "4", title: "Apostilla", desc: "Obtenemos la apostilla de La Haya" },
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

      {/* FAQ Section */}
      <section className="section-padding bg-[#F8F6F1]">
        <div className="container">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Preguntas Frecuentes
            </h2>
            <p className="text-[#001A5E]/60 text-lg max-w-2xl mx-auto">
              Respuestas a las dudas más comunes sobre notarización y apostillas.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group bg-white rounded-lg border border-[#001A5E]/10 overflow-hidden hover:border-[#F1BB4C]/40 transition-all duration-300"
              >
                <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-[#F8F6F1] transition-colors">
                  <h3 className="font-bold text-[#001A5E] text-lg">{faq.question}</h3>
                  <ArrowRight
                    size={20}
                    className="text-[#F1BB4C] group-open:rotate-90 transition-transform"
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
              ¿Necesitas notarización o apostilla?
            </h2>
            <p className="text-[#F8F6F1]/80 text-lg mb-8 font-[Source_Sans_3]">
              Contáctanos hoy y obtén tus documentos notarizados y apostillados con validez internacional.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/contacto"
                className="btn-primary no-underline inline-flex items-center justify-center gap-2"
              >
                Tramitar Ahora
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
