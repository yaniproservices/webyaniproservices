/**
 * Servicios Page — Yani Pro Services & Travel
 * Página que muestra todos los servicios disponibles
 */
import { Link } from "wouter";
import { ArrowRight, FileText, Globe, Building2, Calculator, Scale, Stamp, Languages } from "lucide-react";
import Layout from "@/components/Layout";

const services = [
  {
    icon: FileText,
    title: "Migratorio USCIS",
    description: "Preparación de formularios, peticiones familiares, ajuste de estatus, permisos de trabajo y más.",
    href: "/migratorio-uscis",
  },
  {
    icon: Globe,
    title: "Extranjería España",
    description: "Trámites de nacionalidad, residencia, arraigo y gestiones ante el consulado español.",
    href: "/extranjeria-espana",
  },
  {
    icon: Building2,
    title: "Consulado Cubano",
    description: "Gestiones consulares en Washington: pasaportes, poderes, legalizaciones y otros trámites.",
    href: "/consulado-cubano",
  },
  {
    icon: Calculator,
    title: "Taxes",
    description: "Preparación de impuestos personales y de negocio. Sin estrés, sin enredos y reclamando lo que te corresponde.",
    href: "/taxes",
  },
  {
    icon: Scale,
    title: "Mociones Pro Se",
    description: "Preparación y organización de documentación para quienes se representan a sí mismos. Tú decides, yo te ayudo a presentarlo bien.",
    href: "/mociones-pro-se",
  },
  {
    icon: Stamp,
    title: "Notary Public & Apostillas",
    description: "Notarización de documentos y apostillas de La Haya para validez legal internacional.",
    href: "/notary-public",
  },
  {
    icon: Languages,
    title: "Traducción Certificada ATA",
    description: "Traducciones certificadas para USCIS y trámites migratorios. Incluye declaración jurada del traductor aceptada por agencias federales.",
    href: "/traduccion-certificada",
  },
];

export default function Servicios() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-b from-[#001A5E]/5 to-white">
        <div className="container">
          <div className="text-center mb-12 md:mb-16">
            <span className="gold-line mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Todos nuestros servicios
            </h1>
            <p className="text-[#001A5E]/60 text-lg max-w-3xl mx-auto">
              Cada trámite tiene su complejidad, pero con la preparación adecuada todo se vuelve más sencillo. Explora todos nuestros servicios especializados en migración, extranjería, consulados e impuestos.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, index) => (
              <Link
                key={service.href}
                href={service.href}
                className="group block bg-[#F8F6F1] rounded-xl p-8 border border-[#001A5E]/5 hover:border-[#F1BB4C]/40 hover:shadow-lg hover:shadow-[#F1BB4C]/5 transition-all duration-300 no-underline card-hover-lift"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-[#F1BB4C]/20 to-[#F1BB4C]/10 flex items-center justify-center group-hover:from-[#F1BB4C]/30 group-hover:to-[#F1BB4C]/20 transition-all duration-300 shadow-sm">
                    <service.icon size={28} className="text-[#F1BB4C] group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <span className="text-4xl font-bold text-[#F1BB4C] font-[Playfair_Display] opacity-80 group-hover:opacity-100 transition-opacity">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-[#001A5E] group-hover:text-[#F1BB4C] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-[#001A5E]/70 text-base mb-4 leading-relaxed">
                  {service.description}
                </p>
                <span className="inline-flex items-center gap-1 text-[#F1BB4C] font-semibold text-sm font-[Source_Sans_3] group-hover:gap-2 transition-all">
                  Ver más <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-[#001A5E] to-[#001A5E]/90 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-[#F1BB4C]" />
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-[#F1BB4C]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#F1BB4C]/5 rounded-full blur-3xl" />
        
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold !text-[#F8F6F1] mb-4">
              ¿Listo para comenzar?
            </h2>
            <p className="text-[#F8F6F1]/80 text-lg mb-8 font-[Source_Sans_3]">
              Elige el servicio que necesitas y comienza tu trámite hoy mismo.
            </p>
            <Link
              href="/"
              className="btn-primary no-underline inline-flex"
            >
              Comienza tu caso
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
