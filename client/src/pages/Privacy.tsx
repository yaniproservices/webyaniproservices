/**
 * Privacy Policy Page — Yani Pro Services & Travel
 * Política de Privacidad profesional y completa
 * Enfocada en protección de datos sensibles migratorios
 */
import Layout from "@/components/Layout";
import ConfidentialitySection from "@/components/ConfidentialitySection";
import { Shield, Lock, Eye, FileText } from "lucide-react";

export default function Privacy() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-b from-[#001A5E]/10 to-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="gold-line mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Política de Privacidad
            </h1>
            <p className="text-[#001A5E]/70 text-lg">
              Tu confidencialidad es nuestra prioridad. Conoce cómo protegemos tu información.
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="section-padding">
        <div className="container max-w-3xl">
          {/* Last Updated */}
          <div className="bg-[#F8F6F1] rounded-lg p-6 mb-8 border border-[#001A5E]/10">
            <p className="text-sm text-[#001A5E]/60">
              <strong>Última actualización:</strong> Julio 2026
            </p>
          </div>

          {/* Introduction */}
          <div className="prose prose-sm max-w-none mb-12">
            <h2 className="text-2xl font-bold text-[#001A5E] mb-4">
              1. Introducción
            </h2>
            <p className="text-[#001A5E]/70 leading-relaxed mb-6">
              Yani Pro Services & Travel ("nosotros", "nuestro" o "la empresa") se compromete a proteger tu privacidad y garantizar que tengas una experiencia positiva en nuestro sitio web y al trabajar con nosotros. Esta Política de Privacidad explica cómo recopilamos, utilizamos, divulgamos y protegemos tu información.
            </p>
            <p className="text-[#001A5E]/70 leading-relaxed mb-6">
              Entendemos que trabajar en trámites migratorios, consulares y fiscales requiere compartir información extremadamente sensible y personal. Por eso, la protección de tus datos es fundamental en nuestras operaciones.
            </p>
          </div>

          {/* Information We Collect */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#001A5E] mb-4">
              2. Información que Recopilamos
            </h2>
            <p className="text-[#001A5E]/70 leading-relaxed mb-6">
              Recopilamos información que nos proporcionas directamente y que es necesaria para brindarte nuestros servicios:
            </p>
            <div className="space-y-4">
              <div className="bg-[#F8F6F1] rounded-lg p-4 border-l-4 border-[#F1BB4C]">
                <h3 className="font-semibold text-[#001A5E] mb-2">
                  Información Personal Identificable
                </h3>
                <ul className="text-[#001A5E]/70 text-sm space-y-2">
                  <li>• Nombre completo, fecha de nacimiento y nacionalidad</li>
                  <li>• Números de identificación (pasaporte, cédula, SSN, etc.)</li>
                  <li>• Dirección de residencia y contacto</li>
                  <li>• Correo electrónico y número de teléfono</li>
                  <li>• Información familiar y de dependientes</li>
                </ul>
              </div>
              <div className="bg-[#F8F6F1] rounded-lg p-4 border-l-4 border-[#F1BB4C]">
                <h3 className="font-semibold text-[#001A5E] mb-2">
                  Información Sensible de Trámites
                </h3>
                <ul className="text-[#001A5E]/70 text-sm space-y-2">
                  <li>• Documentos migratorios (visas, permisos, green cards)</li>
                  <li>• Información fiscal y de impuestos</li>
                  <li>• Documentos notariales y apostillas</li>
                  <li>• Historial de casos y seguimiento legal</li>
                  <li>• Información de empleadores y antecedentes laborales</li>
                </ul>
              </div>
              <div className="bg-[#F8F6F1] rounded-lg p-4 border-l-4 border-[#F1BB4C]">
                <h3 className="font-semibold text-[#001A5E] mb-2">
                  Información de Navegación
                </h3>
                <ul className="text-[#001A5E]/70 text-sm space-y-2">
                  <li>• Dirección IP y tipo de navegador</li>
                  <li>• Páginas visitadas y tiempo de permanencia</li>
                  <li>• Cookies y tecnologías similares</li>
                </ul>
              </div>
            </div>
          </div>

          {/* How We Use Information */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#001A5E] mb-4">
              3. Cómo Utilizamos tu Información
            </h2>
            <p className="text-[#001A5E]/70 leading-relaxed mb-6">
              Utilizamos tu información únicamente para:
            </p>
            <ul className="space-y-3 text-[#001A5E]/70">
              <li className="flex gap-3">
                <span className="text-[#F1BB4C] font-bold">✓</span>
                <span>Preparar y gestionar tus trámites migratorios, consulares y fiscales</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#F1BB4C] font-bold">✓</span>
                <span>Comunicarnos contigo sobre el estado de tu caso</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#F1BB4C] font-bold">✓</span>
                <span>Enviar confirmaciones, recordatorios y actualizaciones</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#F1BB4C] font-bold">✓</span>
                <span>Cumplir con requisitos legales y regulatorios</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#F1BB4C] font-bold">✓</span>
                <span>Mejorar nuestros servicios basados en tu retroalimentación</span>
              </li>
            </ul>
          </div>

          {/* Data Protection */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#001A5E] mb-4">
              4. Protección de Datos
            </h2>
            <p className="text-[#001A5E]/70 leading-relaxed mb-6">
              Implementamos medidas de seguridad técnicas, administrativas y físicas para proteger tu información:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border border-[#001A5E]/10">
                <div className="flex items-center gap-3 mb-3">
                  <Lock size={20} className="text-[#F1BB4C]" />
                  <h3 className="font-semibold text-[#001A5E]">Encriptación</h3>
                </div>
                <p className="text-sm text-[#001A5E]/70">
                  Todos los datos se transmiten mediante encriptación SSL/TLS de 256 bits.
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-[#001A5E]/10">
                <div className="flex items-center gap-3 mb-3">
                  <Shield size={20} className="text-[#F1BB4C]" />
                  <h3 className="font-semibold text-[#001A5E]">Acceso Restringido</h3>
                </div>
                <p className="text-sm text-[#001A5E]/70">
                  Solo personal autorizado puede acceder a tu información sensible.
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-[#001A5E]/10">
                <div className="flex items-center gap-3 mb-3">
                  <Eye size={20} className="text-[#F1BB4C]" />
                  <h3 className="font-semibold text-[#001A5E]">Monitoreo</h3>
                </div>
                <p className="text-sm text-[#001A5E]/70">
                  Monitoreamos continuamente accesos no autorizados.
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-[#001A5E]/10">
                <div className="flex items-center gap-3 mb-3">
                  <FileText size={20} className="text-[#F1BB4C]" />
                  <h3 className="font-semibold text-[#001A5E]">Auditorías</h3>
                </div>
                <p className="text-sm text-[#001A5E]/70">
                  Realizamos auditorías regulares de seguridad.
                </p>
              </div>
            </div>
          </div>

          {/* Data Sharing */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#001A5E] mb-4">
              5. Compartición de Datos
            </h2>
            <p className="text-[#001A5E]/70 leading-relaxed mb-6">
              <strong>No vendemos ni compartimos tu información con terceros sin tu consentimiento explícito.</strong>
            </p>
            <p className="text-[#001A5E]/70 leading-relaxed mb-6">
              Solo compartimos información cuando es necesario para:
            </p>
            <ul className="space-y-3 text-[#001A5E]/70">
              <li className="flex gap-3">
                <span className="text-[#F1BB4C] font-bold">•</span>
                <span>Cumplir con autoridades gubernamentales (USCIS, consulados, etc.) como parte de tu trámite</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#F1BB4C] font-bold">•</span>
                <span>Trabajar con abogados especializados (solo con tu autorización)</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#F1BB4C] font-bold">•</span>
                <span>Cumplir con obligaciones legales o regulatorias</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#F1BB4C] font-bold">•</span>
                <span>Proveedores de servicios que nos ayudan (hosting, email, pagos) bajo acuerdos de confidencialidad</span>
              </li>
            </ul>
          </div>

          {/* Data Retention */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#001A5E] mb-4">
              6. Retención de Datos
            </h2>
            <p className="text-[#001A5E]/70 leading-relaxed mb-6">
              Mantenemos tu información durante el tiempo necesario para:
            </p>
            <ul className="space-y-3 text-[#001A5E]/70">
              <li>• Completar tu trámite y proporcionar seguimiento</li>
              <li>• Cumplir con requisitos legales y fiscales (mínimo 7 años)</li>
              <li>• Resolver disputas o reclamaciones</li>
              <li>• Mantener registros de auditoría</li>
            </ul>
            <p className="text-[#001A5E]/70 leading-relaxed mt-6">
              Después de este período, eliminamos o anonimizamos tu información de forma segura.
            </p>
          </div>

          {/* Your Rights */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#001A5E] mb-4">
              7. Tus Derechos
            </h2>
            <p className="text-[#001A5E]/70 leading-relaxed mb-6">
              Tienes derecho a:
            </p>
            <ul className="space-y-3 text-[#001A5E]/70">
              <li className="flex gap-3">
                <span className="text-[#F1BB4C] font-bold">✓</span>
                <span><strong>Acceso:</strong> Solicitar una copia de tu información</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#F1BB4C] font-bold">✓</span>
                <span><strong>Corrección:</strong> Corregir información inexacta</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#F1BB4C] font-bold">✓</span>
                <span><strong>Eliminación:</strong> Solicitar la eliminación de tus datos (sujeto a obligaciones legales)</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#F1BB4C] font-bold">✓</span>
                <span><strong>Portabilidad:</strong> Recibir tus datos en formato estructurado</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#F1BB4C] font-bold">✓</span>
                <span><strong>Objeción:</strong> Objetar ciertos usos de tus datos</span>
              </li>
            </ul>
            <p className="text-[#001A5E]/70 leading-relaxed mt-6">
              Para ejercer estos derechos, contáctanos a <strong>office@yaniproservices.com</strong>
            </p>
          </div>

          {/* Cookies */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#001A5E] mb-4">
              8. Cookies y Tecnologías de Rastreo
            </h2>
            <p className="text-[#001A5E]/70 leading-relaxed mb-6">
              Utilizamos cookies para:
            </p>
            <ul className="space-y-2 text-[#001A5E]/70 mb-6">
              <li>• Mantener tu sesión activa</li>
              <li>• Recordar tus preferencias</li>
              <li>• Analizar el uso del sitio (Google Analytics)</li>
              <li>• Mejorar la experiencia del usuario</li>
            </ul>
            <p className="text-[#001A5E]/70 leading-relaxed">
              Puedes controlar las cookies en la configuración de tu navegador. Sin embargo, deshabilitarlas puede afectar la funcionalidad del sitio.
            </p>
          </div>

          {/* Third-Party Links */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#001A5E] mb-4">
              9. Enlaces a Terceros
            </h2>
            <p className="text-[#001A5E]/70 leading-relaxed">
              Nuestro sitio puede contener enlaces a sitios web de terceros. No somos responsables de sus políticas de privacidad. Te recomendamos revisar sus políticas antes de compartir información.
            </p>
          </div>

          {/* Changes to Policy */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#001A5E] mb-4">
              10. Cambios a Esta Política
            </h2>
            <p className="text-[#001A5E]/70 leading-relaxed">
              Podemos actualizar esta Política de Privacidad ocasionalmente. Los cambios significativos se comunicarán por correo electrónico o mediante un aviso prominente en el sitio. Tu uso continuado del sitio implica aceptación de los cambios.
            </p>
          </div>

          {/* Contact */}
          <div className="bg-gradient-to-r from-[#001A5E]/5 to-[#F1BB4C]/5 rounded-lg p-8 border border-[#001A5E]/10">
            <h2 className="text-2xl font-bold text-[#001A5E] mb-4">
              11. Contacto
            </h2>
            <p className="text-[#001A5E]/70 leading-relaxed mb-6">
              Si tienes preguntas sobre esta Política de Privacidad o cómo manejamos tu información, contáctanos:
            </p>
            <div className="space-y-3">
              <p className="text-[#001A5E]/70">
                <strong>Email:</strong> office@yaniproservices.com
              </p>
              <p className="text-[#001A5E]/70">
                <strong>WhatsApp:</strong> +1 (432) 316-1650
              </p>
              <p className="text-[#001A5E]/70">
                <strong>Empresa:</strong> Yani Pro Services & Travel
              </p>
            </div>
          </div>
        </div>
      </section>
      <ConfidentialitySection />
    </Layout>
  );
}
