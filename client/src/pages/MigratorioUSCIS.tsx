/**
 * Migratorio USCIS Page — Yani Pro Services & Travel
 * Design: "Puente Dorado" — Formularios detallados con botones individuales de WhatsApp
 */
import { ArrowRight, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import CTASection from "@/components/CTASection";
import DisclaimerModal from "@/components/DisclaimerModal";

const WHATSAPP_NUMBER = "14323161650";

const formularios = [
  {
    code: "I-130",
    title: "Petición de Familiar",
    description: "La usa un ciudadano o residente para solicitar a un familiar. Suele ser el primer paso en los casos por familia.",
  },
  {
    code: "I-485",
    title: "Ajuste de Estatus",
    description: "Para solicitar la residencia permanente (green card) sin tener que salir de Estados Unidos.",
  },
  {
    code: "I-765",
    title: "Permiso de Trabajo (EAD)",
    description: "Para pedir autorización de empleo mientras tu caso está en proceso.",
  },
  {
    code: "I-131",
    title: "Documento de Viaje (Advance Parole)",
    description: "Para solicitar permiso de viajar y regresar a EE. UU. mientras tienes un caso pendiente.",
  },
  {
    code: "I-90",
    title: "Renovación o Reemplazo de Green Card",
    description: "Para renovar o reemplazar tu tarjeta de residente vencida, perdida o dañada.",
  },
  {
    code: "N-400",
    title: "Ciudadanía (Naturalización)",
    description: "Para solicitar la ciudadanía estadounidense cuando cumples el tiempo y los requisitos como residente.",
  },
  {
    code: "I-751",
    title: "Remover Condiciones de Residencia",
    description: "Para residentes condicionales por matrimonio que necesitan pasar a la residencia permanente.",
  },
  {
    code: "I-864",
    title: "Declaración de Sostenimiento Económico",
    description: "El patrocinador demuestra que cuenta con los medios para mantener al solicitante.",
  },
  {
    code: "I-129F",
    title: "Petición de Prometido(a) (K-1)",
    description: "Para que un ciudadano solicite a su prometido(a) extranjero(a).",
  },
  {
    code: "I-589",
    title: "Asilo",
    description: "Para solicitar asilo cuando temes regresar a tu país.",
  },
  {
    code: "AR-11",
    title: "Cambio de Dirección",
    description: "Para notificarle a USCIS tu nueva dirección y mantener tu caso al día.",
  },
  {
    code: "I-601",
    title: "Perdón de Inadmisibilidad (Waiver)",
    description: "Para solicitar un perdón de ciertos motivos que impiden la admisión o la residencia.",
  },
  {
    code: "I-601A",
    title: "Perdón Provisional por Presencia Ilegal",
    description: "Permite pedir el perdón por presencia ilegal estando dentro de EE. UU., antes de salir a la entrevista consular.",
  },
  {
    code: "I-212",
    title: "Permiso para Volver a Solicitar Admisión",
    description: "Para personas que fueron removidas o deportadas y necesitan permiso para volver a solicitar su entrada.",
  },
  {
    code: "I-360",
    title: "Visa Juvenil (SIJS)",
    description: "Protección para menores que han sido abusados, abandonados o descuidados por uno o ambos padres.",
  },
  {
    code: "I-360",
    title: "VAWA · Autopetición",
    description: "Permite que ciertos familiares que han sufrido maltrato por parte de un cónyuge, padre o hijo ciudadano o residente soliciten por su cuenta, de forma confidencial.",
  },
];

function getWhatsAppLink(code: string, title: string) {
  const message = encodeURIComponent(
    `Hola Yanieris 👋 Vi tu página web y me interesa la forma ${code} (${title}). ¿Me puedes dar más información?`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

export default function MigratorioUSCIS() {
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
      {/* Hero */}
      <section className="section-padding overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="gold-line mb-6" />
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Trámites migratorios{" "}
                <span className="text-[#F1BB4C]">ante USCIS</span>
              </h1>
              <p className="text-lg text-[#001A5E]/70 mb-6 max-w-lg">
                Preparo tus formularios con el cuidado y la precisión que tu caso merece. Desde peticiones familiares hasta naturalización, te acompaño en cada paso del camino.
              </p>
              <p className="text-base text-[#001A5E]/50 italic">
                Cada formulario cuenta. Un error puede significar retrasos de meses. Por eso reviso cada detalle como si fuera mi propio caso.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663641708208/9vRwaTRnR3K25JhGjbxgdk/hero-uscis-6N5q7ZuPwFHsau5NtrdVne.webp"
                alt="Documentos migratorios USCIS"
                className="w-full rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-4 -left-4 w-20 h-20 border-b-4 border-l-4 border-[#F1BB4C] rounded-bl-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Formularios Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <span className="gold-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Encuentra tu formulario
            </h2>
            <p className="text-[#001A5E]/60 text-lg max-w-2xl mx-auto">
              Entiende para qué sirve y escríbeme para prepararlo contigo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {formularios.map((form, index) => (
              <div
                key={`${form.code}-${index}`}
                className="bg-[#F8F6F1] rounded-xl p-6 border border-[#001A5E]/5 hover:border-[#F1BB4C]/30 transition-colors flex flex-col"
              >
                <div className="flex items-start gap-3 mb-3">
                  <span className="inline-block bg-[#001A5E] text-[#F8F6F1] text-xs font-bold font-[Source_Sans_3] px-2.5 py-1 rounded shrink-0">
                    {form.code}
                  </span>
                  <h3 className="text-lg font-bold leading-tight">{form.title}</h3>
                </div>
                <p className="text-[#001A5E]/60 text-[15px] leading-relaxed mb-4 flex-1">
                  {form.description}
                </p>
                <a
                  href={getWhatsAppLink(form.code, form.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !py-2.5 !px-4 text-sm justify-center no-underline w-full sm:w-auto"
                >
                  <MessageCircle size={16} />
                  Tramitar Ahora
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-12">
            <span className="gold-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              ¿Cómo funciona el proceso?
            </h2>
            <p className="text-[#001A5E]/60 text-lg">
              Sencillo, claro y sin sorpresas.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="relative">
              {/* Vertical gold line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-[#F1BB4C]/20 hidden md:block" />

              <div className="space-y-8">
                {[
                  { num: "01", title: "Consulta inicial", description: "Me cuentas qué formulario necesitas preparar y revisamos juntos los documentos que vas a necesitar." },
                  { num: "02", title: "Recopilación de documentos", description: "Te guío paso a paso sobre qué documentos necesitas y cómo obtenerlos." },
                  { num: "03", title: "Preparación de formularios", description: "Completo tus formularios con precisión, verificando cada detalle antes de enviar." },
                  { num: "04", title: "Envío y seguimiento", description: "Te acompaño hasta que recibas tu confirmación y durante todo el proceso." },
                ].map((paso) => (
                  <div key={paso.num} className="flex gap-6 items-start">
                    <div className="w-12 h-12 rounded-full bg-[#F1BB4C]/10 border-2 border-[#F1BB4C] flex items-center justify-center shrink-0 relative z-10">
                      <span className="text-[#001A5E] font-bold text-sm font-[Source_Sans_3]">
                        {paso.num}
                      </span>
                    </div>
                    <div className="pt-2">
                      <h3 className="text-xl font-bold mb-2">{paso.title}</h3>
                      <p className="text-[#001A5E]/60">{paso.description}</p>
                    </div>
                  </div>
                ))}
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
              <strong className="text-[#001A5E]">Nota:</strong> Estas descripciones son orientativas. Yani Pro Services & Travel ofrece la preparación de tus formas de USCIS; <strong>no brinda asesoría legal de abogado.</strong> La decisión de qué formulario presentar es tuya.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="¿Tienes un trámite pendiente con USCIS?"
        subtitle="No dejes que la burocracia te detenga. Escríbeme y revisamos tu caso sin compromiso."
      />
    </Layout>
    </>
  );
}
