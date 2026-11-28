/**
 * Footer Component — Yani Pro Services & Travel
 * Original brand asset and protected legal/contact content on a white surface.
 */
import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";

const footerLinkClass = "nav-link inline-flex min-h-[44px] items-center rounded-lg py-2 text-sm leading-6 text-[#526077] no-underline transition-colors duration-200 motion-reduce:transition-none hover:text-[#001A5E] hover:underline hover:underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001A5E]";

export default function Footer() {
  return (
    <footer className="site-footer border-t border-[#001A5E]/10 bg-[#FFFFFF] text-[#101828] font-['Plus_Jakarta_Sans']">
      {/* Main Footer */}
      <div className="site-footer-inner mx-auto w-full max-w-[1200px] px-4 pb-6 pt-12 sm:px-6 md:pt-16">
        <div className="site-footer-grid grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1.1fr_1.15fr_0.75fr_1.1fr] lg:gap-x-8">
          {/* Brand Column */}
          <div className="min-w-0">
            <Link href="/" className="site-footer-logo inline-flex min-h-[48px] items-center rounded-lg no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001A5E]">
              <img
                src="/manus-storage/yani-logo_5cfe67f9.png"
                alt="Yani Pro Services & Travel"
                loading="lazy"
                decoding="async"
                className="h-12 w-auto max-w-[200px] object-contain"
              />
            </Link>
            <p className="mt-5 max-w-[290px] text-sm leading-7 text-[#526077]">
              Te acompaño en cada paso de tu proceso migratorio con dedicación, experiencia y un trato cercano.
            </p>
          </div>

          {/* All seven original service destinations */}
          <div className="min-w-0">
            <h2 className="mb-3 text-sm font-bold text-[#001A5E]">Servicios</h2>
            <nav aria-label="Servicios en el pie de página" className="flex flex-col items-start">
              <Link href="/migratorio-uscis" className={footerLinkClass}>
                Migratorio USCIS
              </Link>
              <Link href="/extranjeria-espana" className={footerLinkClass}>
                Extranjería España
              </Link>
              <Link href="/consulado-cubano" className={footerLinkClass}>
                Consulado Cubano (Washington)
              </Link>
              <Link href="/taxes" className={footerLinkClass}>
                Taxes
              </Link>
              <Link href="/mociones-pro-se" className={footerLinkClass}>
                Mociones Pro Se
              </Link>
              <Link href="/notary-public" className={footerLinkClass}>
                Notary Public & Apostillas
              </Link>
              <Link href="/traduccion-certificada" className={footerLinkClass}>
                Traducción Certificada ATA
              </Link>
            </nav>
          </div>

          <div className="min-w-0">
            <h2 className="mb-3 text-sm font-bold text-[#001A5E]">Conoce más</h2>
            <nav aria-label="Conoce más" className="flex flex-col items-start">
              <Link href="/sobre-mi" className={footerLinkClass}>Sobre mí</Link>
              <Link href="/testimonios" className={footerLinkClass}>Testimonios</Link>
              <Link href="/faq" className={footerLinkClass}>FAQ</Link>
              <Link href="/consulta-pagada" className={footerLinkClass}>Agendar cita</Link>
              <Link href="/contacto" className={footerLinkClass}>Contacto</Link>
              <Link href="/servicios" className={footerLinkClass}>Ver todos los servicios</Link>
            </nav>
          </div>

          {/* Original Contact Info */}
          <div className="min-w-0">
            <h2 className="mb-3 text-sm font-bold text-[#001A5E]">Contacto</h2>
            <div className="flex flex-col gap-1">
              <a href="https://wa.me/14323161650?text=Hola%20Yanieris%20%F0%9F%91%8B%20Vi%20tu%20p%C3%A1gina%20web%20y%20quiero%20m%C3%A1s%20informaci%C3%B3n%20sobre%20tus%20servicios." target="_blank" rel="noopener noreferrer" className={`${footerLinkClass} gap-3`}>
                <Phone aria-hidden="true" size={16} className="shrink-0 text-[#001A5E]" />
                +1 (432) 316-1650
              </a>
              <a href="mailto:office@yaniproservices.com" className={`${footerLinkClass} min-w-0 gap-3`}>
                <Mail aria-hidden="true" size={16} className="shrink-0 text-[#001A5E]" />
                <span className="min-w-0 break-words [overflow-wrap:anywhere]">office@yaniproservices.com</span>
              </a>
              <span className="flex min-h-[44px] items-center gap-3 py-2 text-sm leading-6 text-[#526077]">
                <MapPin aria-hidden="true" size={16} className="shrink-0 text-[#001A5E]" />
                Estados Unidos
              </span>
            </div>
          </div>
        </div>

        {/* Legal Links */}
        <nav aria-label="Información legal" className="mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 border-t border-[#001A5E]/10 pt-5 text-center">
          <Link href="/privacidad" className={`${footerLinkClass} text-xs`}>
            Política de Privacidad
          </Link>
          <span aria-hidden="true" className="text-xs text-[#526077]">·</span>
          <Link href="/terminos-de-uso" className={`${footerLinkClass} text-xs`}>
            Términos de Uso
          </Link>
        </nav>
      </div>

      {/* Legal Disclaimer — original wording retained verbatim */}
      <div className="site-footer-legal border-t border-[#001A5E]/10 bg-[#F5F7FB]">
        <div className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6">
          <div className="mb-4 rounded-xl border border-[#001A5E]/10 bg-[#FFFFFF] p-4 sm:p-5">
            <p className="mx-auto max-w-[960px] text-center text-xs leading-6 text-[#526077]">
              <strong className="text-[#001A5E]">Aviso importante:</strong> Yani Pro Services & Travel se dedica a la preparación de formularios y gestión de trámites migratorios.
              <strong> No brindamos asesoría legal de abogado ni servicios de CPA (Contador Público Certificado).</strong> Para consultas legales o contables,
              le recomendamos buscar un profesional licenciado en su jurisdicción.
            </p>
          </div>
          <p className="text-center text-xs leading-6 text-[#526077]">
            © {new Date().getFullYear()} Yani Pro Services & Travel. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
