/**
 * Términos de Uso — Yani Pro Services & Travel
 * Descargo de responsabilidad formal: no asesoría legal ni fiscal
 */
import Layout from "@/components/Layout";
import { Link } from "wouter";
import { Shield, FileText, AlertTriangle, Scale, Calculator, Globe, Mail } from "lucide-react";

export default function TerminosUso() {
  const lastUpdated = "30 de julio de 2026";

  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-[#001A5E]">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center text-[#F8F6F1]">
            <div className="w-14 h-14 rounded-full bg-[#F1BB4C]/20 flex items-center justify-center mx-auto mb-6">
              <Shield size={28} className="text-[#F1BB4C]" />
            </div>
            <span className="gold-line mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Términos de Uso
            </h1>
            <p className="text-[#F8F6F1]/70 text-lg">
              Yani Pro Services & Travel — Última actualización: {lastUpdated}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-3xl mx-auto space-y-10">

            {/* Aviso principal */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 md:p-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
                  <AlertTriangle size={22} className="text-amber-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#001A5E] mb-3">
                    Aviso importante — Lea antes de continuar
                  </h2>
                  <p className="text-[#001A5E]/80 leading-relaxed">
                    <strong>Yani Pro Services & Travel no es un bufete de abogados, no ejerce la abogacía y no brinda asesoría legal de ningún tipo.</strong> Tampoco somos Contadores Públicos Certificados (CPA) ni brindamos asesoría fiscal profesional. Los servicios que ofrecemos se limitan estrictamente a la preparación, organización y gestión de documentación y formularios.
                  </p>
                </div>
              </div>
            </div>

            {/* Sección 1 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#001A5E]/5 flex items-center justify-center shrink-0">
                  <FileText size={20} className="text-[#001A5E]" />
                </div>
                <h2 className="text-2xl font-bold text-[#001A5E]">1. Naturaleza del servicio</h2>
              </div>
              <div className="pl-12 space-y-3 text-[#001A5E]/70 leading-relaxed">
                <p>
                  Yani Pro Services & Travel es una empresa de preparación de formularios y gestión de trámites. Nuestros servicios incluyen, entre otros:
                </p>
                <ul className="list-disc list-inside space-y-1.5 ml-2">
                  <li>Preparación y organización de formularios migratorios (USCIS, consulados)</li>
                  <li>Gestión de trámites ante el Consulado Cubano</li>
                  <li>Trámites de extranjería para España</li>
                  <li>Preparación de declaraciones de impuestos federales y estatales</li>
                  <li>Servicios de Notary Public y apostillas</li>
                  <li>Traducciones certificadas ATA para USCIS</li>
                  <li>Asistencia en la preparación de documentos para mociones Pro Se ante la Corte de Inmigración (EOIR)</li>
                </ul>
                <p>
                  En ningún caso nuestros servicios implican representación legal, asesoría jurídica, asesoría contable o cualquier otra forma de práctica profesional regulada.
                </p>
              </div>
            </div>

            {/* Sección 2 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#001A5E]/5 flex items-center justify-center shrink-0">
                  <Scale size={20} className="text-[#001A5E]" />
                </div>
                <h2 className="text-2xl font-bold text-[#001A5E]">2. Descargo de responsabilidad legal</h2>
              </div>
              <div className="pl-12 space-y-3 text-[#001A5E]/70 leading-relaxed">
                <p>
                  <strong className="text-[#001A5E]">No somos abogados y no ejercemos la abogacía.</strong> El uso de nuestros servicios no crea ni establece una relación abogado-cliente. Ninguna comunicación con Yani Pro Services & Travel, ya sea por escrito, verbal o electrónica, constituye asesoría legal.
                </p>
                <p>
                  El contenido de este sitio web, incluyendo artículos de blog, páginas de servicios y materiales informativos, tiene carácter exclusivamente educativo e informativo. No debe interpretarse como asesoría legal aplicable a ninguna situación particular.
                </p>
                <p>
                  Para situaciones que requieran orientación legal específica sobre su caso migratorio, le recomendamos consultar con un abogado de inmigración debidamente licenciado en su jurisdicción.
                </p>
              </div>
            </div>

            {/* Sección 3 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#001A5E]/5 flex items-center justify-center shrink-0">
                  <Calculator size={20} className="text-[#001A5E]" />
                </div>
                <h2 className="text-2xl font-bold text-[#001A5E]">3. Descargo de responsabilidad fiscal</h2>
              </div>
              <div className="pl-12 space-y-3 text-[#001A5E]/70 leading-relaxed">
                <p>
                  <strong className="text-[#001A5E]">No somos Contadores Públicos Certificados (CPA) ni asesores fiscales.</strong> Nuestros servicios de preparación de impuestos se limitan a la recopilación de información proporcionada por el cliente y la preparación de formularios fiscales estándar.
                </p>
                <p>
                  No brindamos planificación fiscal, asesoría tributaria especializada ni representación ante el IRS. Para situaciones fiscales complejas, le recomendamos consultar con un CPA o asesor fiscal certificado.
                </p>
                <p>
                  La información fiscal publicada en este sitio es de carácter general y puede no reflejar los cambios más recientes en la legislación tributaria. Siempre verifique la información con fuentes oficiales como IRS.gov.
                </p>
              </div>
            </div>

            {/* Sección 4 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#001A5E]/5 flex items-center justify-center shrink-0">
                  <Globe size={20} className="text-[#001A5E]" />
                </div>
                <h2 className="text-2xl font-bold text-[#001A5E]">4. Uso del sitio web</h2>
              </div>
              <div className="pl-12 space-y-3 text-[#001A5E]/70 leading-relaxed">
                <p>
                  Al acceder y utilizar este sitio web, usted acepta estos Términos de Uso en su totalidad. Si no está de acuerdo con alguna parte de estos términos, le pedimos que no utilice este sitio.
                </p>
                <p>
                  El contenido de este sitio es propiedad de Yani Pro Services & Travel y está protegido por las leyes de derechos de autor aplicables. No está permitida su reproducción total o parcial sin autorización expresa por escrito.
                </p>
                <p>
                  Nos reservamos el derecho de modificar estos Términos de Uso en cualquier momento. Los cambios entran en vigor desde su publicación en este sitio. Le recomendamos revisar esta página periódicamente.
                </p>
              </div>
            </div>

            {/* Sección 5 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#001A5E]/5 flex items-center justify-center shrink-0">
                  <Shield size={20} className="text-[#001A5E]" />
                </div>
                <h2 className="text-2xl font-bold text-[#001A5E]">5. Limitación de responsabilidad</h2>
              </div>
              <div className="pl-12 space-y-3 text-[#001A5E]/70 leading-relaxed">
                <p>
                  Yani Pro Services & Travel no será responsable por decisiones tomadas por el cliente basadas en información obtenida de este sitio web o de nuestras comunicaciones. La responsabilidad de verificar la exactitud y vigencia de cualquier información migratoria, fiscal o legal recae en el usuario.
                </p>
                <p>
                  Los resultados de trámites migratorios o fiscales dependen de múltiples factores fuera de nuestro control, incluyendo decisiones de agencias gubernamentales como USCIS, el IRS, consulados u otras entidades. No garantizamos resultados específicos.
                </p>
              </div>
            </div>

            {/* Sección 6 — Contacto */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#001A5E]/5 flex items-center justify-center shrink-0">
                  <Mail size={20} className="text-[#001A5E]" />
                </div>
                <h2 className="text-2xl font-bold text-[#001A5E]">6. Contacto</h2>
              </div>
              <div className="pl-12 space-y-3 text-[#001A5E]/70 leading-relaxed">
                <p>
                  Si tiene preguntas sobre estos Términos de Uso o sobre la naturaleza de nuestros servicios, puede comunicarse con nosotros:
                </p>
                <ul className="list-none space-y-2 ml-2">
                  <li>
                    <strong className="text-[#001A5E]">Correo electrónico:</strong>{" "}
                    <a href="mailto:office@yaniproservices.com" className="text-[#001A5E] underline hover:text-[#F1BB4C] transition-colors">
                      office@yaniproservices.com
                    </a>
                  </li>
                  <li>
                    <strong className="text-[#001A5E]">Formulario de contacto:</strong>{" "}
                    <Link href="/contacto" className="text-[#001A5E] underline hover:text-[#F1BB4C] transition-colors">
                      yaniproservices.com/contacto
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Resumen final */}
            <div className="bg-[#001A5E] rounded-2xl p-6 md:p-8 text-[#F8F6F1]">
              <h3 className="text-lg font-bold mb-3 text-[#F1BB4C]">Resumen ejecutivo</h3>
              <ul className="space-y-2 text-[#F8F6F1]/80 text-sm leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-[#F1BB4C] mt-0.5 shrink-0">✓</span>
                  Preparamos formularios y organizamos documentación — no ejercemos la abogacía.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F1BB4C] mt-0.5 shrink-0">✓</span>
                  Preparamos declaraciones de impuestos — no somos CPA ni asesores fiscales.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F1BB4C] mt-0.5 shrink-0">✓</span>
                  El contenido del sitio es informativo — no constituye asesoría legal ni fiscal.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F1BB4C] mt-0.5 shrink-0">✓</span>
                  No garantizamos resultados — las decisiones finales corresponden a agencias gubernamentales.
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
}
