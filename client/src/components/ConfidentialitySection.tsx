/**
 * Confidentiality Section Component
 * Sección que destaca la protección de datos y confidencialidad
 */
import { Lock, Shield, Eye, CheckCircle, X } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function ConfidentialitySection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <section className="section-padding bg-gradient-to-r from-[#001A5E]/5 to-[#F1BB4C]/5">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <span className="gold-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#001A5E]">
              Tu Confidencialidad es Sagrada
            </h2>
            <p className="text-[#001A5E]/70 text-lg max-w-2xl mx-auto mb-8">
              Entendemos que trabajar en trámites migratorios requiere compartir información extremadamente sensible. Por eso, la protección de tus datos es nuestro compromiso fundamental.
            </p>
            
            {/* CTA Button */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="btn-primary no-underline inline-flex justify-center"
            >
              Ver aquí
            </button>
          </div>

          {/* Modal */}
          {isModalOpen && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                {/* Modal Header */}
                <div className="sticky top-0 bg-white border-b border-[#001A5E]/10 p-6 flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-[#001A5E]">Tu Confidencialidad es Sagrada</h2>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="p-2 hover:bg-[#F8F6F1] rounded-lg transition-colors"
                  >
                    <X size={24} className="text-[#001A5E]" />
                  </button>
                </div>

                {/* Modal Content */}
                <div className="p-6 space-y-6">
                  <p className="text-[#001A5E]/70 text-lg">
                    Entendemos que trabajar en trámites migratorios requiere compartir información extremadamente sensible. Por eso, la protección de tus datos es nuestro compromiso fundamental.
                  </p>

                  {/* Features Grid */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-[#F8F6F1] rounded-lg p-6 border border-[#001A5E]/10">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-[#F1BB4C]/10 flex items-center justify-center shrink-0">
                          <Lock size={24} className="text-[#F1BB4C]" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-[#001A5E] mb-2">Encriptación de Nivel Militar</h3>
                          <p className="text-sm text-[#001A5E]/70">
                            Todos tus datos se transmiten con encriptación SSL/TLS de 256 bits. Lo mismo que usan bancos y gobiernos.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-[#F8F6F1] rounded-lg p-6 border border-[#001A5E]/10">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-[#F1BB4C]/10 flex items-center justify-center shrink-0">
                          <Shield size={24} className="text-[#F1BB4C]" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-[#001A5E] mb-2">Acceso Restringido</h3>
                          <p className="text-sm text-[#001A5E]/70">
                            Solo yo y personal autorizado pueden acceder a tu información. Nunca se comparte con terceros sin tu consentimiento.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-[#F8F6F1] rounded-lg p-6 border border-[#001A5E]/10">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-[#F1BB4C]/10 flex items-center justify-center shrink-0">
                          <Eye size={24} className="text-[#F1BB4C]" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-[#001A5E] mb-2">Monitoreo Continuo</h3>
                          <p className="text-sm text-[#001A5E]/70">
                            Monitoreamos constantemente accesos no autorizados y realizamos auditorías de seguridad regularmente.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-[#F8F6F1] rounded-lg p-6 border border-[#001A5E]/10">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-[#F1BB4C]/10 flex items-center justify-center shrink-0">
                          <CheckCircle size={24} className="text-[#F1BB4C]" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-[#001A5E] mb-2">Cumplimiento Legal</h3>
                          <p className="text-sm text-[#001A5E]/70">
                            Cumplimos con GDPR, LGPD y todas las regulaciones de protección de datos aplicables.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Key Points */}
                  <div className="bg-[#F8F6F1] rounded-lg p-6 border border-[#001A5E]/10">
                    <h3 className="font-semibold text-[#001A5E] mb-4">Lo que garantizamos:</h3>
                    <ul className="space-y-3">
                      <li className="flex gap-3 items-start">
                        <span className="text-[#F1BB4C] font-bold mt-1">✓</span>
                        <span className="text-[#001A5E]/70">
                          <strong>Confidencialidad total:</strong> Tu información nunca será vendida, compartida o utilizada para marketing sin tu consentimiento explícito.
                        </span>
                      </li>
                      <li className="flex gap-3 items-start">
                        <span className="text-[#F1BB4C] font-bold mt-1">✓</span>
                        <span className="text-[#001A5E]/70">
                          <strong>Retención limitada:</strong> Guardamos tus datos solo el tiempo necesario para completar tu trámite y cumplir requisitos legales.
                        </span>
                      </li>
                      <li className="flex gap-3 items-start">
                        <span className="text-[#F1BB4C] font-bold mt-1">✓</span>
                        <span className="text-[#001A5E]/70">
                          <strong>Derechos garantizados:</strong> Puedes acceder, corregir o solicitar la eliminación de tus datos en cualquier momento.
                        </span>
                      </li>
                      <li className="flex gap-3 items-start">
                        <span className="text-[#F1BB4C] font-bold mt-1">✓</span>
                        <span className="text-[#001A5E]/70">
                          <strong>Transparencia:</strong> Sabrás exactamente qué información tenemos y cómo la usamos.
                        </span>
                      </li>
                    </ul>
                  </div>

                  {/* Modal CTA */}
                  <div className="text-center pt-4">
                    <Link
                      href="/privacidad"
                      className="btn-primary no-underline inline-flex justify-center"
                    >
                      Ver Política de Privacidad
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
