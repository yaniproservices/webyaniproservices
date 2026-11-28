/**
 * CTA Section — Reutilizable al final de cada página
 * Design: "Puente Dorado" — Gold accent button, warm invitation
 */
import { Phone, Calendar } from "lucide-react";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
}

export default function CTASection({
  title = "¿Listo para dar el siguiente paso?",
  subtitle = "Hablemos sin costo sobre tu situación. Estoy aquí para ayudarte.",
}: CTASectionProps) {
  return (
    <section className="cta-panel section-padding bg-[#001A5E] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-white/15" />

      <div className="container text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold !text-[#F8F6F1] mb-4">
          {title}
        </h2>
        <p className="text-[#F8F6F1]/80 text-lg max-w-xl mx-auto mb-8 font-[Source_Sans_3]">
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/14323161650?text=Hola%20Yanieris%20%F0%9F%91%8B%20Vi%20tu%20p%C3%A1gina%20web%20y%20quiero%20m%C3%A1s%20informaci%C3%B3n%20sobre%20tus%20servicios."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary no-underline"
          >
            <Phone size={18} />
            Escríbeme por WhatsApp
          </a>
          <a
            href="/contacto"
            className="btn-secondary !bg-transparent !border-white/35 !text-white hover:!bg-white hover:!text-[#001A5E] no-underline"
          >
            <Calendar size={18} />
            Primer contacto sin costo
          </a>
        </div>
      </div>
    </section>
  );
}
