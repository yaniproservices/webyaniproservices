import { Link } from "wouter";
import {
  ArrowRight,
  ArrowUpRight,
  Star,
} from "lucide-react";
import Layout from "@/components/Layout";
import ClientsCounterSection from "@/components/ClientsCounterSection";

const services = [
  {
    image: "/service-uscis.png",
    alt: "Migratorio USCIS - Yani Pro Services",
    title: "Migratorio USCIS",
    description:
      "Preparación de formularios, peticiones familiares, ajuste de estatus, permisos de trabajo y más.",
    href: "/migratorio-uscis",
  },
  {
    image: "/service-espana.png",
    alt: "Extranjería España - Yani Pro Services",
    title: "Extranjería España",
    description:
      "Trámites de nacionalidad, residencia, arraigo y gestiones ante el consulado español.",
    href: "/extranjeria-espana",
  },
  {
    image: "/service-cuba.png",
    alt: "Consulado Cubano - Yani Pro Services",
    title: "Consulado Cubano",
    description:
      "Gestiones consulares en Washington: pasaportes, poderes, legalizaciones y otros trámites.",
    href: "/consulado-cubano",
  },
  {
    image: "/service-taxes.png",
    alt: "Taxes - Yani Pro Services",
    title: "Taxes",
    description:
      "Preparación de impuestos personales y de negocio. Sin estrés, sin enredos y reclamando lo que te corresponde.",
    href: "/taxes",
  },
  {
    image: "/service-mociones.png",
    alt: "Mociones Pro Se - Yani Pro Services",
    title: "Mociones Pro Se",
    description:
      "Preparación y organización de documentación para quienes se representan a sí mismos. Tú decides, yo te ayudo a presentarlo bien.",
    href: "/mociones-pro-se",
  },
  {
    image: "/service-notary.png",
    alt: "Notary Public & Apostillas - Yani Pro Services",
    title: "Notary Public & Apostillas",
    description:
      "Notarización de documentos y apostillas de La Haya para validez legal internacional.",
    href: "/notary-public",
  },
  {
    image: "/service-traduccion.png",
    alt: "Traducción Certificada ATA - Yani Pro Services",
    title: "Traducción Certificada ATA",
    description:
      "Traducciones certificadas para USCIS y trámites migratorios. Incluye declaración jurada del traductor aceptada por agencias federales.",
    href: "/traduccion-certificada",
  },
];

export default function Home() {
  return (
    <Layout>
      <section
        aria-labelledby="home-title"
        className="home-hero relative overflow-hidden border-b border-[#001A5E]/10 bg-[#F8F6F1] px-5 pb-14 pt-12 sm:px-8 sm:py-16 lg:py-24"
      >
        {/* Imagen de fondo con Yanieris en su oficina */}
        <img
          src="/hero-bg.png"
          alt="Yanieris Rojas en su oficina de Yani Pro Services"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[78%_center] sm:object-[82%_center] lg:object-right"
        />

        {/* Degradado blanco suave a la izquierda para lectura perfecta y claridad total sobre tu retrato */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/25 lg:from-white/95 lg:via-white/75 lg:to-transparent"
        />

        <div className="home-container relative z-10 mx-auto w-full max-w-[1200px]">
          <div className="max-w-[580px]">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#001A5E]/80">
              Yani Pro Services
            </p>
            <h1
              id="home-title"
              className="home-heading m-0 text-[42px] font-bold leading-[1.08] tracking-[-0.045em] text-[#001A5E] sm:text-[54px] lg:text-[64px]"
            >
              <span className="block">Tus documentos.</span>
              <span className="mt-1 block">Con claridad.</span>
              <span aria-hidden="true" className="mt-6 block h-1 w-16 rounded-full bg-[#F1BB4C]" />
            </h1>
            <p className="mt-6 text-lg leading-[1.65] text-[#001A5E]/85">
              Te ayudo a preparar y organizar tu documentación para trámites migratorios, fiscales y consulares, con atención a cada detalle.
            </p>
            <p className="home-disclaimer mb-6 mt-5 rounded-xl border border-[#001A5E]/15 bg-white/90 px-4 py-3 text-sm leading-[1.6] text-[#001A5E]/80 shadow-xs backdrop-blur-[2px]">
              Servicio de preparación de documentos. No somos una firma de abogados ni brindamos asesoría legal o fiscal.
            </p>
            <Link
              href="/servicios-migratorios"
              className="home-action inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#001A5E] px-6 py-3.5 text-base font-semibold text-white no-underline shadow-md transition-[transform,box-shadow,background-color] duration-200 hover:bg-[#092A78] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001A5E] motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none sm:w-auto"
            >
              Servicios Migratorios
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="home-services-title"
        className="home-services bg-white px-5 py-10 sm:px-8 sm:py-12"
      >
        <div className="home-container mx-auto w-full max-w-[1200px]">
          <div className="mb-8 max-w-[760px] sm:mb-10">
            <h2
              id="home-services-title"
              className="home-heading mb-3 text-[28px] font-bold leading-[1.15] tracking-[-0.035em] text-[#001A5E] sm:text-[34px]"
            >
              Servicios que te ofrezco
            </h2>
            <p className="m-0 text-base leading-[1.65] text-[#001A5E]/75">
              Cada trámite tiene su complejidad, pero con la preparación adecuada todo se vuelve más sencillo.
            </p>
          </div>
          <div className="home-services-grid grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {services.map((service, index) => (
              <Link
                key={service.href}
                href={service.href}
                className="home-service-card group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#001A5E]/10 bg-[#F8F6F1] text-[#001A5E] no-underline transition-[transform,box-shadow,border-color] duration-200 hover:border-[#F1BB4C] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001A5E] motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.99] motion-reduce:transform-none motion-reduce:transition-none"
              >
                <div className="relative h-48 w-full overflow-hidden bg-[#001A5E]/5">
                  <img
                    src={service.image}
                    alt={service.alt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-4 rounded-xl bg-white/95 px-2.5 py-1 text-lg font-bold leading-none text-[#001A5E] shadow-sm backdrop-blur-[2px]"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="mb-3 text-xl font-bold text-[#001A5E]">{service.title}</h3>
                  <p className="mb-5 text-base leading-[1.65] text-[#001A5E]/75">{service.description}</p>
                  <span className="mt-auto inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#001A5E] underline-offset-4 group-hover:underline">
                    Ver más
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="home-digital-title"
        className="home-digital bg-white px-5 pb-12 pt-2 sm:px-8 sm:pb-16"
      >
        <div className="home-container mx-auto w-full max-w-[1200px]">
          <div className="home-digital-panel grid grid-cols-1 gap-6 rounded-[24px] border border-[#001A5E]/10 bg-[#F8F6F1] p-6 sm:p-8 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:items-center lg:gap-12 lg:p-10">
            <div>
              <p className="home-digital-name m-0 text-[28px] font-bold leading-[1.2] tracking-[-0.03em] text-[#001A5E] sm:text-[32px]">Yani Digital</p>
            </div>
            <div className="lg:border-l lg:border-[#F1BB4C] lg:pl-10">
              <h2 id="home-digital-title" className="home-heading mb-4 max-w-[550px] text-[26px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#001A5E] sm:text-[32px]">Identidad Visual para Negocios</h2>
              <a href="https://www.digitalyani.com" target="_blank" rel="noopener noreferrer" className="home-text-link inline-flex min-h-11 items-center gap-3 text-base font-semibold text-[#001A5E] no-underline underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001A5E]">
                Conoce Yani Digital
                <ArrowUpRight size={19} aria-hidden="true" />
                <span className="sr-only"> (se abre en una nueva pestaña)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <ClientsCounterSection />

      <section aria-labelledby="home-testimonials-title" className="home-testimonials bg-white px-5 py-10 sm:px-8 sm:py-12">
        <div className="home-container mx-auto w-full max-w-[1200px]">
          <div className="home-testimonials-panel flex flex-col gap-6 rounded-[24px] border border-[#001A5E]/10 bg-[#F8F6F1] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:p-10">
            <div className="flex items-start gap-5">
              <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F1BB4C]/20 text-[#001A5E] sm:inline-flex">
                <Star size={28} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div className="max-w-[640px]">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-[#001A5E]/75">Testimonios</p>
                <h2 id="home-testimonials-title" className="mb-3 text-[28px] font-bold leading-[1.2] text-[#001A5E] sm:text-[32px]">Lo que dicen mis clientes</h2>
                <p className="m-0 text-base leading-[1.65] text-[#001A5E]/75">Testimonios reales de personas que confiaron en mí para resolver sus trámites migratorios. ¿Ya completaste tu trámite conmigo? Déjame tu opinión en Google.</p>
              </div>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-3 sm:flex-row lg:w-auto">
              <Link href="/testimonios" className="home-testimonials-action inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[#001A5E] px-6 py-3.5 text-sm font-bold text-white no-underline transition-[transform,box-shadow,background-color] duration-200 hover:bg-[#092A78] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001A5E] motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none">
                Ver testimonios
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a
                href="https://g.page/r/CQF3z4f3ky0oECE/review"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#001A5E]/20 bg-white px-6 py-3.5 text-sm font-bold text-[#001A5E] no-underline transition-[transform,box-shadow,border-color] duration-200 hover:border-[#F1BB4C] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001A5E]"
              >
                Opinar en Google
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}