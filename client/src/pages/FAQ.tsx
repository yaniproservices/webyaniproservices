/**
 * FAQ Page — Yani Pro Services & Travel
 * Interactive FAQ with tabs for different service categories
 */
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Layout from "@/components/Layout";
import { HomeFAQIntro } from "@/components/HomeSupportingContent";

type FAQCategory = "usa" | "cuba" | "españa" | "taxes";

interface FAQItem {
  question: string;
  answer: string;
}

type FAQData = {
  usa: FAQItem[];
  cuba: FAQItem[];
  españa: FAQItem[];
  taxes: FAQItem[];
};

const faqData: FAQData = {
  usa: [
    {
      question: "¿Ustedes son abogados?",
      answer:
        "No, y se lo decimos con total transparencia. Somos preparadores profesionales de formularios migratorios. Esto significa que no brindamos asesoría legal ni representación ante USCIS o las cortes de inmigración. Lo que sí hacemos —y lo hacemos muy bien— es preparar su documentación de forma completa, correcta y profesional, con información educativa basada en fuentes oficiales.",
    },
    {
      question: "¿Me pueden asesorar y decirme qué trámite debo hacer?",
      answer:
        "No ofrecemos asesoría legal, pero sí le acompañamos de manera profesional. Nuestro trabajo comienza escuchándole: necesitamos entender qué es lo que usted realmente quiere lograr para poder ayudarle en su proceso.",
    },
    {
      question: "¿Qué tipos de trámites preparan?",
      answer:
        "Preparamos una amplia variedad de formularios migratorios, entre ellos: peticiones familiares (I-130), residencia permanente (I-485), permisos de trabajo (I-765), ciudadanía (N-400), renovación o reemplazo de green card (I-90), solicitudes de asilo, perdones migratorios y más. Si no ve su trámite en la lista, contáctenos — es muy probable que podamos ayudarle.",
    },
    {
      question: "¿Ustedes garantizan que mi caso será aprobado?",
      answer:
        "No, y le pedimos que desconfíe de cualquier persona que le prometa una aprobación garantizada — nadie puede hacerlo, ni siquiera un abogado. La decisión final siempre corresponde a USCIS. Lo que sí le garantizamos es un trabajo profesional: un formulario completo, sin errores, con la evidencia bien organizada y presentado correctamente.",
    },
    {
      question: "¿Cuánto demora mi trámite ante USCIS?",
      answer:
        "Los tiempos de procesamiento dependen del tipo de formulario y del centro de servicio que atienda su caso, y cambian constantemente. Le recomendamos revisar los tiempos actuales en el sitio oficial de USCIS.",
    },
    {
      question: "¿Tengo que ir presencialmente a su oficina?",
      answer:
        "No. Trabajamos con clientes en todos los estados de Estados Unidos de forma 100% online. No necesita estar presente en nuestra oficina para realizar ningún trámite. Y si usted desea sentirse más seguro, con gusto hacemos videollamada para conocernos, revisar sus documentos juntos y aclarar todas sus dudas.",
    },
    {
      question: "¿Puedo pagar en cuotas o a plazos?",
      answer:
        "¡Sí! Aceptamos planes de pago flexibles a través de Klarna, Afterpay, Affirm entre otros, para que pueda dividir el costo de su servicio en pagos cómodos. El proceso corre una verificación de crédito, pero es rápida y fácil de aprobar en la mayoría de los casos.",
    },
  ],
  cuba: [
    {
      question: "¿Qué trámites puedo hacer en el Consulado Cubano?",
      answer:
        "En el Consulado Cubano de Washington preparamos y gestionamos trámites como: pasaportes, poderes notariales, legalizaciones de documentos, certificados de nacimiento, matrimonio y divorcio, y otros trámites consulares. Contáctenos para conocer si podemos ayudarle con su caso específico.",
    },
    {
      question: "¿Cuánto tiempo tarda un trámite consular?",
      answer:
        "Los tiempos varían según el tipo de trámite y la carga de trabajo del consulado. Generalmente, los trámites pueden tomar desde 2 a 8 semanas. Le mantendremos informado en cada etapa del proceso.",
    },
    {
      question: "¿Necesito estar presente en el consulado?",
      answer:
        "Depende del trámite. Algunos requieren comparecencia personal, mientras que otros pueden tramitarse con poderes notariales. Le asesoraremos sobre los requisitos específicos de su caso.",
    },
    {
      question: "¿Cuánto están demorando los pasaportes cubanos?",
      answer:
        "Actualmente el tiempo aproximado es de 60 a 90 días. Los tiempos dependen del consulado y pueden variar.",
    },
    {
      question: "¿Qué incluye el servicio de pasaporte?",
      answer:
        "Nuestro servicio es completo para que usted no tenga que preocuparse por nada: incluye la foto, la preparación de su solicitud, el envío al consulado y el retorno del pasaporte hasta la puerta de su hogar.",
    },
    {
      question: "¿Puedo solicitar en línea cualquier servicio del consulado?",
      answer:
        "Sí, con nosotros tiene la facilidad desde su hogar en cualquier momento solicitar el servicio deseado sin problemas. Todo a su tiempo.",
    },
  ],
  españa: [
    {
      question: "Sin ser residente legal en Estados Unidos, ¿puedo tramitar un visado para España?",
      answer:
        "Depende — cada caso se evalúa de forma individual. Lo que sí podemos decirle es que hemos tenido muy buenos resultados con personas que no son residentes legales ni ciudadanas de Estados Unidos, y que han logrado la aprobación de sus visados de residencia familiar y visados de estudios. Contáctenos y con gusto evaluamos su situación para ver qué opciones existen para usted.",
    },
    {
      question: "¿Hasta dónde llega su acompañamiento en el trámite?",
      answer:
        "Le acompañamos de la mano desde el momento en que firmamos el contrato hasta que su trámite quede resuelto. Trabajamos su expediente con dedicación en cada etapa: preparación de documentos, requisitos consulares, presentación y seguimiento. Es importante aclarar que la decisión final siempre corresponde a la autoridad consular o de extranjería, pero lo que sí le garantizamos es un expediente bien preparado y que usted no estará solo en ningún momento del proceso.",
    },
    {
      question: "¿Qué tipos de visados de España pueden preparar?",
      answer:
        "Preparamos solicitudes para visados de residencia familiar, visados de estudios, visados de trabajo, y otros tipos de visados según su situación particular. Contáctenos para evaluar su caso.",
    },
    {
      question: "¿Tengo que ir presencialmente a su oficina?",
      answer:
        "No. Trabajamos con clientes en todos los estados de Estados Unidos de forma 100% online. No necesita estar presente en nuestra oficina para realizar ningún trámite. Y si usted desea sentirse más seguro, con gusto hacemos videollamada para conocernos, revisar sus documentos juntos y aclarar todas sus dudas.",
    },
    {
      question: "¿Puedo pagar en cuotas o a plazos?",
      answer:
        "¡Sí! Aceptamos planes de pago flexibles a través de Klarna, Afterpay, Affirm entre otros, para que pueda dividir el costo de su servicio en pagos cómodos. El proceso corre una verificación de crédito, pero es rápida y fácil de aprobar en la mayoría de los casos.",
    },
  ],
  taxes: [
    {
      question: "¿Preparan impuestos para personas que no tienen número de seguro social?",
      answer:
        "Sí. Podemos preparar sus impuestos utilizando un ITIN (Individual Taxpayer Identification Number). Si aún no tiene uno, le asesoraremos sobre cómo obtenerlo.",
    },
    {
      question: "¿Qué documentos necesito para preparar mis impuestos?",
      answer:
        "Necesitaremos: formularios W-2 (si es empleado), recibos de ingresos 1099 (si es independiente), comprobantes de gastos deductibles, información de dependientes, y otros documentos según su situación. Le enviaremos una lista completa cuando contacte.",
    },
    {
      question: "¿Puedo reclamar reembolso si pagué demasiados impuestos?",
      answer:
        "Sí, es posible. Si ha pagado más impuestos de los que debe, puede reclamar un reembolso. Nuestro trabajo incluye maximizar sus deducciones legales para asegurar que reciba lo que le corresponde.",
    },
    {
      question: "No tengo número de Seguro Social, ¿puedo declarar taxes?",
      answer:
        "Sí. Puede declarar con un ITIN (número de identificación personal del contribuyente). Y si aún no lo tiene, también le ayudamos con la preparación de la solicitud (formulario W-7) junto con su declaración.",
    },
    {
      question: "No declaré en años anteriores, ¿todavía puedo hacerlo?",
      answer:
        "Sí, se pueden preparar declaraciones de años atrasados. De hecho, ponerse al día puede ser importante para trámites migratorios, préstamos y para reclamar reembolsos que aún le pertenezcan. Contáctenos y revisamos su caso.",
    },
  ],
};

const categories: { id: FAQCategory; label: string }[] = [
  { id: "usa", label: "📋 Estados Unidos (USCIS)" },
  { id: "cuba", label: "🏛️ Consulado Cubano" },
  { id: "españa", label: "🇪🇸 España" },
  { id: "taxes", label: "💰 Taxes" },
];

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState<FAQCategory>("usa");
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const currentFAQs: FAQItem[] = faqData[activeCategory];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="section-padding bg-[#F8F6F1]">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto">
            <span className="gold-line mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Preguntas Frecuentes
            </h1>
            <p className="text-lg text-[#001A5E]/70">
              Encuentra respuestas a las preguntas más comunes sobre nuestros servicios. Si no encuentras lo que buscas, contáctanos directamente.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding">
        <div className="container max-w-4xl">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  setActiveCategory(category.id);
                  setExpandedIndex(0);
                }}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-[#F1BB4C] text-[#001A5E] shadow-lg shadow-[#F1BB4C]/30"
                    : "bg-[#F8F6F1] text-[#001A5E] border border-[#001A5E]/10 hover:border-[#F1BB4C]/40"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {currentFAQs.map((faq: FAQItem, index: number) => (
              <div
                key={index}
                className="bg-white rounded-xl border border-[#001A5E]/10 overflow-hidden hover:border-[#F1BB4C]/40 transition-all duration-300"
              >
                <button
                  onClick={() =>
                    setExpandedIndex(expandedIndex === index ? null : index)
                  }
                  className="w-full px-6 py-5 flex items-start justify-between gap-4 hover:bg-[#F8F6F1] transition-colors duration-300 text-left"
                >
                  <h3 className="font-semibold text-[#001A5E] text-lg leading-tight">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    size={20}
                    className={`text-[#F1BB4C] shrink-0 transition-transform duration-300 ${
                      expandedIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {expandedIndex === index && (
                  <div className="px-6 py-5 bg-[#F8F6F1] border-t border-[#001A5E]/10">
                    <p className="text-[#001A5E]/70 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 p-8 bg-gradient-to-r from-[#001A5E] to-[#001A5E]/90 rounded-xl text-center">
            <h3 className="text-2xl font-bold text-[#F8F6F1] mb-3">
              ¿No encontraste tu respuesta?
            </h3>
            <p className="text-[#F8F6F1]/80 mb-6">
              Contáctanos directamente y con gusto resolveremos tus dudas.
            </p>
            <a
              href="https://wa.me/14323161650?text=Hola%20Yanieris%20%F0%9F%91%8B%20Tengo%20una%20pregunta%20sobre%20tus%20servicios."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#F1BB4C] text-[#001A5E] rounded-lg font-semibold hover:shadow-lg hover:shadow-[#F1BB4C]/30 transition-all duration-300 no-underline"
            >
              Enviar mensaje por WhatsApp
            </a>
          </div>
        </div>
      </section>
      <HomeFAQIntro />
    </Layout>
  );
}
