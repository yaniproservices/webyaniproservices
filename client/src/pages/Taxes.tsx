/**
 * Taxes Page — Yani Pro Services & Travel
 * Design: "Puente Dorado" — Warm, trust-building
 * Servicios: Taxes Personales, Taxes de Compañía, Caso diferente
 * Con imagen hero como las otras páginas de servicios
 */
import { FileText, Building2, HelpCircle, MessageCircle } from "lucide-react";
import Layout from "@/components/Layout";
import CTASection from "@/components/CTASection";

const WHATSAPP_NUMBER = "14323161650";

const services = [
  {
    icon: FileText,
    title: "Taxes Personales",
    description:
      "Preparación de tu declaración de impuestos personal, federal y estatal. Reúno tu información, reviso que todo esté en orden y te explico tu situación en palabras que sí se entienden. Ideal para empleados, trabajadores por cuenta propia (1099) y familias.",
    buttonText: "Tramitar Ahora",
    message: "Hola Yanieris 👋 Quiero saber más sobre la preparación de mis taxes personales.",
  },
  {
    icon: Building2,
    title: "Taxes de Compañía",
    description:
      "Preparación de los impuestos de tu negocio o LLC, con tus ingresos y gastos organizados y presentados como debe ser. Para que tu empresa cumpla tranquila y tú duermas en paz.",
    buttonText: "Tramitar Ahora",
    message: "Hola Yanieris 👋 Quiero saber más sobre la preparación de los taxes de mi compañía.",
  },
  {
    icon: HelpCircle,
    title: "¿Tu caso es diferente?",
    description:
      "Cuéntame tu situación y te digo cómo puedo ayudarte.",
    buttonText: "Escríbeme tu caso",
    message: "Hola Yanieris 👋 Tengo una duda sobre mis impuestos y quiero saber si me puedes ayudar.",
  },
];

export default function Taxes() {
  return (
    <Layout>
      {/* Hero with Image */}
      <section className="relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663641708208/9vRwaTRnR3K25JhGjbxgdk/hero-taxes-j4f35KoECKyCD2mdAfECPJ.webp"
            alt="Preparación de impuestos profesional"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#001A5E]/85 via-[#001A5E]/70 to-[#001A5E]/40" />
        </div>

        {/* Content */}
        <div className="relative container py-20 md:py-28 lg:py-32">
          <div className="max-w-2xl">
            <span className="block w-12 h-1 bg-[#F1BB4C] mb-6 rounded-full" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Taxes
            </h1>
            <p className="text-xl md:text-2xl font-[Playfair_Display] text-white/90 mb-4">
              ¿La temporada de impuestos te estresa?{" "}
              <span className="text-[#F1BB4C]">Respira, yo me encargo.</span>
            </p>
            <p className="text-lg text-white/75 max-w-xl">
              Preparo tus taxes personales y los de tu negocio claro, sin enredos y cuidando que reclames todo lo que por ley te corresponde.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-12">
            <span className="gold-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              ¿En qué puedo ayudarte?
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-2xl p-8 md:p-10 border border-[#001A5E]/5 hover:border-[#F1BB4C]/30 transition-colors"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#F1BB4C]/10 flex items-center justify-center shrink-0">
                    <service.icon size={22} className="text-[#F1BB4C]" />
                  </div>
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold">{service.title}</h2>
                  </div>
                </div>
                <p className="text-[#001A5E]/70 mb-6 ml-16">
                  {service.description}
                </p>
                <div className="ml-16">
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(service.message)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary no-underline inline-flex text-sm"
                  >
                    <MessageCircle size={16} />
                    {service.buttonText}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="pb-12">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="bg-[#001A5E]/5 rounded-xl p-6 text-center">
              <p className="text-sm text-[#001A5E]/60">
                Yani Pro Services & Travel ofrece preparación de impuestos. No brinda servicios de CPA ni asesoría legal de abogado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="¿Listo para hacer tus taxes sin estrés?"
        subtitle="Escríbeme y te cuento cómo funciona. Sin compromiso."
      />
    </Layout>
  );
}
