/**
 * Home — editorial introduction, seven-service Bento and Yani Digital.
 * Secondary content from the original Home lives in HomeSupportingContent.
 */
import { Link } from "wouter";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calculator,
  FileText,
  Globe,
  Languages,
  Scale,
  Stamp,
} from "lucide-react";
import Layout from "@/components/Layout";

const services = [
  {
    icon: FileText,
    title: "Servicios Migratorios",
    originalTitle: "Migratorio USCIS",
    description:
      "Preparación de formularios, peticiones familiares, ajuste de estatus, permisos de trabajo y más.",
    href: "/servicios-migratorios",
  },
  {
    icon: Globe,
    title: "Extranjería España",
    description:
      "Trámites de nacionalidad, residencia, arraigo y gestiones ante el consulado español.",
    href: "/extranjeria-espana",
  },
  {
    icon: Building2,
    title: "Consulado Cubano",
    description:
      "Gestiones consulares en Washington: pasaportes, poderes, legalizaciones y otros trámites.",
    href: "/consulado-cubano",
  },
  {
    icon: Calculator,
    title: "Taxes",
    description:
      "Preparación de impuestos personales y de negocio. Sin estrés, sin enredos y reclamando lo que te corresponde.",
    href: "/taxes",
  },
  {
    icon: Scale,
    title: "Mociones Pro Se",
    description:
      "Preparación y organización de documentación para quienes se representan a sí mismos. Tú decides, yo te ayudo a presentarlo bien.",
    href: "/mociones-pro-se",
  },
  {
    icon: Stamp,
    title: "Notary Public & Apostillas",
    description:
      "Notarización de documentos y apostillas de La Haya para validez legal internacional.",
    href: "/notary-public",
  },
  {
    icon: Languages,
    title: "Traducción Certificada ATA",
    description:
      "Traducciones certificadas para USCIS y trámites migratorios. Incluye declaración jurada del traductor.",
    href: "/traduccion-certificada",
  },
];

export default function Home() {
  return (
    <Layout>
      <section
        aria-labelledby="home-title"
        className="home-hero bg-[#FFFFFF] px-5 pb-16 pt-14 sm:px-8 sm:py-20 lg:py-28"
      >
        <div className="home-container mx-auto w-full max-w-[1200px]">
          <p className="home-eyebrow mb-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#526077] lg:mb-10">
            Yani Pro Services
          </p>
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-16">
            <h1
              id="home-title"
              className="home-heading m-0 text-[42px] font-bold leading-[1.08] tracking-[-0.045em] text-[#101828] [font-family:'Plus_Jakarta_Sans',sans-serif] sm:text-[56px] lg:text-[70px]"
            >
              <span className="block">Tus documentos.</span>
              <span className="block text-[#001A5E]">Con claridad.</span>
            </h1>
            <div className="home-hero-copy max-w-[480px]">
              <p className="m-0 text-lg leading-[1.65] text-[#526077]">
                Te ayudo a preparar y organizar tu documentación para trámites
                migratorios, fiscales y consulares, con atención a cada detalle.
              </p>
              <p className="home-disclaimer mb-7 mt-5 rounded-xl bg-[#F5F7FB] px-4 py-3 text-sm leading-[1.6] text-[#526077]">
                Servicio de preparación de documentos. No somos una firma de
                abogados ni brindamos asesoría legal o fiscal.
              </p>
              <Link
                href="/servicios-migratorios"
                className="home-action inline-flex min-h-12 w-full items-center justify-center gap-4 rounded-xl bg-[#001A5E] px-6 py-3.5 text-base font-semibold text-[#FFFFFF] no-underline transition-[transform,box-shadow] duration-200 hover:shadow-[0_6px_16px_rgba(0,26,94,0.12)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001A5E] motion-safe:hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none sm:w-auto"
              >
                Servicios Migratorios
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="home-services-title"
        className="home-services bg-[#F5F7FB] px-5 py-16 sm:px-8 sm:py-20 lg:py-24"
      >
        <div className="home-container mx-auto w-full max-w-[1200px]">
          <div className="mb-8 flex flex-col items-start justify-between gap-6 sm:mb-10 lg:flex-row lg:items-end lg:gap-12">
            <div className="max-w-[650px]">
              <h2
                id="home-services-title"
                className="home-heading mb-4 text-[32px] font-bold leading-[1.15] tracking-[-0.035em] text-[#101828] [font-family:'Plus_Jakarta_Sans',sans-serif] sm:text-[40px]"
              >
                Servicios que te ofrezco
              </h2>
              <p className="m-0 max-w-[590px] text-base leading-[1.65] text-[#526077] sm:text-lg">
                Cada trámite tiene su complejidad, pero con la preparación
                adecuada todo se vuelve más sencillo.
              </p>
            </div>
            <Link
              href="/servicios"
              className="home-text-link inline-flex min-h-11 shrink-0 items-center gap-3 text-sm font-semibold text-[#001A5E] no-underline underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001A5E]"
            >
              Ver todos nuestros servicios
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="bento-grid grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isFeatured = index === 0;
              const isWide = index >= 5;

              return (
                <Link
                  key={service.href}
                  href={service.href}
                  aria-labelledby={`home-service-${index}`}
                  className={`bento-card flex min-h-[270px] flex-col rounded-[24px] border p-6 no-underline transition-[transform,box-shadow,border-color] duration-200 hover:shadow-[0_8px_24px_rgba(0,26,94,0.06)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001A5E] motion-safe:hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none sm:p-7 ${
                    isFeatured
                      ? "bento-feature min-h-[360px] border-[#001A5E] bg-[#001A5E] text-[#FFFFFF] md:col-span-2 lg:row-span-2 lg:p-10"
                      : `border-[#001A5E]/10 bg-[#FFFFFF] text-[#101828] hover:border-[#001A5E]/30 ${isWide ? "lg:col-span-2" : ""}`
                  }`}
                >
                  <div className="mb-8 flex items-start justify-between gap-4">
                    <Icon
                      size={isFeatured ? 32 : 26}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className={
                        isFeatured ? "text-[#FFFFFF]" : "text-[#001A5E]"
                      }
                    />
                    {isFeatured ? (
                      <span className="pt-1 text-sm font-medium text-[#FFFFFF]">
                        Preparación documental
                      </span>
                    ) : (
                      <ArrowUpRight
                        size={19}
                        strokeWidth={1.5}
                        className="text-[#526077]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className={isFeatured ? "mt-auto max-w-[400px]" : ""}>
                    <h3
                      id={`home-service-${index}`}
                      className={`home-heading mb-3 font-bold tracking-[-0.025em] [font-family:'Plus_Jakarta_Sans',sans-serif] ${
                        isFeatured
                          ? "text-[32px] leading-[1.15] text-[#FFFFFF] sm:text-[40px] lg:text-[44px]"
                          : "text-[21px] leading-[1.25] text-[#101828]"
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p
                      className={`m-0 leading-[1.65] ${
                        isFeatured
                          ? "text-base text-[#FFFFFF]"
                          : "text-[15px] text-[#526077]"
                      }`}
                    >
                      {service.description}
                    </p>
                  </div>
                  {isFeatured && (
                    <span className="mt-8 flex min-h-11 items-center justify-between gap-4 border-t border-[#FFFFFF]/25 pt-5 text-sm font-semibold text-[#FFFFFF]">
                      Ver servicio
                      <ArrowRight size={20} aria-hidden="true" />
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="home-digital-title"
        className="home-digital bg-[#FFFFFF] px-5 py-16 sm:px-8 sm:py-20 lg:py-24"
      >
        <div className="home-container mx-auto w-full max-w-[1200px]">
          <div className="home-digital-panel grid grid-cols-1 gap-7 rounded-[24px] border border-[#001A5E]/10 bg-[#F5F7FB] p-7 sm:p-10 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:items-center lg:gap-16 lg:p-12">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#526077]">
                Proyecto hermano
              </p>
              <p className="home-digital-name m-0 text-[28px] font-bold leading-[1.2] tracking-[-0.03em] text-[#001A5E] [font-family:'Plus_Jakarta_Sans',sans-serif] sm:text-[32px]">
                Yani Digital
              </p>
            </div>
            <div className="lg:border-l lg:border-[#001A5E]/15 lg:pl-12">
              <h2
                id="home-digital-title"
                className="home-heading mb-5 max-w-[550px] text-[28px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#101828] [font-family:'Plus_Jakarta_Sans',sans-serif] sm:text-[36px]"
              >
                Identidad Visual para Negocios
              </h2>
              <a
                href="https://www.digitalyani.com"
                target="_blank"
                rel="noopener noreferrer"
                className="home-text-link inline-flex min-h-11 items-center gap-3 text-base font-semibold text-[#001A5E] no-underline underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001A5E]"
              >
                Conoce Yani Digital
                <ArrowUpRight size={19} aria-hidden="true" />
                <span className="sr-only"> (se abre en una nueva pestaña)</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
