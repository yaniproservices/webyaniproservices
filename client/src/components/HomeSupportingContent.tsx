/**
 * Renderable content preserved from the original Home.
 * Mount these sections on secondary pages, never on the new Home.
 * Copy, image sources, review queries and existing destinations are preserved.
 */
import { Link } from "wouter";
import { ArrowRight, Clock, Heart, Shield, Star } from "lucide-react";
import CTASection from "@/components/CTASection";
import { trpc } from "@/lib/trpc";

const values = [
  {
    icon: Shield,
    title: "Confianza",
    description:
      "Tu tranquilidad es mi prioridad. Trabajo con transparencia y honestidad en cada caso.",
  },
  {
    icon: Heart,
    title: "Cercanía",
    description:
      "No eres un número de caso. Te trato como familia, con dedicación y empatía.",
  },
  {
    icon: Clock,
    title: "Compromiso",
    description:
      "Respeto tus tiempos y me aseguro de que cada documento esté en orden y a tiempo.",
  },
];

export function HomeOriginalIntroduction() {
  return (
    <section className="home-original-introduction bg-[#FFFFFF] px-5 py-16 sm:px-8 sm:py-20">
      <div className="home-container mx-auto w-full max-w-[1200px]">
        <div className="max-w-[760px]">
          <h2 className="home-heading mb-6 text-[32px] font-bold leading-[1.15] tracking-[-0.03em] text-[#101828] [font-family:'Plus_Jakarta_Sans',sans-serif] sm:text-[44px]">
            Tu camino migratorio,{" "}
            <span className="text-[#001A5E]">con alguien de tu lado</span>
          </h2>
          <p className="mb-8 max-w-[650px] text-lg leading-relaxed text-[#526077]">
            Soy Yani, y me dedico a preparar tus formularios y gestionar tus
            trámites migratorios con el cuidado y la atención que mereces. Sin
            estrés, sin confusiones — solo resultados.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="https://wa.me/14323161650?text=Hola%20Yanieris%20%F0%9F%91%8B%20Vi%20tu%20p%C3%A1gina%20web%20y%20quiero%20m%C3%A1s%20informaci%C3%B3n%20sobre%20tus%20servicios."
              target="_blank"
              rel="noopener noreferrer"
              className="home-action inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[#001A5E] px-6 py-3 text-base font-semibold text-[#FFFFFF] no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001A5E]"
            >
              Comienza tu caso
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <Link
              href="/sobre-mi"
              className="home-action inline-flex min-h-12 items-center justify-center rounded-xl border border-[#001A5E]/25 px-6 py-3 text-base font-semibold text-[#001A5E] no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001A5E]"
            >
              Conóceme
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeValues() {
  return (
    <section className="home-values bg-[#F5F7FB] px-5 py-16 sm:px-8 sm:py-20">
      <div className="home-container mx-auto w-full max-w-[1200px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663641708208/9vRwaTRnR3K25JhGjbxgdk/hero-home-KY4AVUdbBWAmUnKwLXxU4x.webp"
            alt="Familia caminando hacia un nuevo comienzo"
            width={1920}
            height={1080}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            className="w-full rounded-[24px]"
          />
          <div>
            <h2 className="home-heading mb-6 text-[32px] font-bold leading-[1.15] tracking-[-0.03em] text-[#101828] [font-family:'Plus_Jakarta_Sans',sans-serif] sm:text-[40px]">
              ¿Por qué confiar en mí?
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-[#526077]">
              Entiendo lo que se siente navegar un sistema migratorio complejo.
              Por eso me aseguro de que cada paso sea claro, cada documento esté
              correcto y tú te sientas acompañado en todo momento.
            </p>
            <div className="space-y-5">
              {values.map(value => (
                <div
                  key={value.title}
                  className="flex gap-4 rounded-2xl border border-[#001A5E]/10 bg-[#FFFFFF] p-5"
                >
                  <value.icon
                    size={24}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[#001A5E]"
                  />
                  <div>
                    <h3 className="home-heading mb-1 text-lg font-bold text-[#101828] [font-family:'Plus_Jakarta_Sans',sans-serif]">
                      {value.title}
                    </h3>
                    <p className="m-0 text-base leading-relaxed text-[#526077]">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeReviewSummary() {
  const { data: testimonios } = trpc.reviews.listApproved.useQuery();
  const { data: averageRating } = trpc.reviews.averageRating.useQuery();
  const displayedTestimonios = testimonios?.slice(0, 3) || [];
  const satisfactionPercentage = averageRating
    ? Math.round((averageRating / 5) * 100)
    : 0;

  if (displayedTestimonios.length === 0) return null;

  return (
    <section className="home-review-summary bg-[#F5F7FB] px-5 py-16 sm:px-8 sm:py-20">
      <div className="home-container mx-auto w-full max-w-[1200px] text-center">
        <h2 className="home-heading mb-4 text-[32px] font-bold leading-[1.15] tracking-[-0.03em] text-[#101828] [font-family:'Plus_Jakarta_Sans',sans-serif] sm:text-[40px]">
          Lo que dicen mis clientes
        </h2>
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[#526077]">
          Testimonios reales de personas que confiaron en mí para resolver sus
          trámites migratorios.
        </p>
        {satisfactionPercentage > 0 && (
          <div className="mt-8 flex flex-col items-center justify-center gap-6">
            <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
              <div className="flex items-center gap-3">
                <div className="text-4xl font-bold text-[#001A5E]">
                  {satisfactionPercentage}%
                </div>
                <div className="text-left">
                  <p className="m-0 font-semibold text-[#101828]">
                    Satisfacción
                  </p>
                  <p className="m-0 text-sm text-[#526077]">
                    {testimonios?.length || 0} testimonios
                  </p>
                </div>
              </div>
              <div
                className="flex gap-1"
                role="img"
                aria-label={`Valoración media: ${averageRating || 0} de 5`}
              >
                {[1, 2, 3, 4, 5].map(star => (
                  <Star
                    key={star}
                    size={20}
                    aria-hidden="true"
                    className={
                      star <= Math.round(averageRating || 0)
                        ? "fill-[#001A5E] text-[#001A5E]"
                        : "text-[#526077]"
                    }
                  />
                ))}
              </div>
            </div>
            <Link
              href="/testimonios"
              className="home-action inline-flex min-h-12 items-center gap-3 rounded-xl bg-[#001A5E] px-6 py-3 text-base font-semibold text-[#FFFFFF] no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001A5E]"
            >
              Ver testimonios
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export function HomeFAQIntro() {
  return (
    <section className="home-faq-intro bg-[#F5F7FB] px-5 py-16 sm:px-8 sm:py-20">
      <div className="home-container mx-auto w-full max-w-[1200px] text-center">
        <h2 className="home-heading mb-4 text-[32px] font-bold leading-[1.15] tracking-[-0.03em] text-[#101828] [font-family:'Plus_Jakarta_Sans',sans-serif] sm:text-[40px]">
          Preguntas Frecuentes
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-[#526077]">
          Respuestas claras a las dudas más comunes que recibo sobre nuestros
          servicios migratorios, fiscales y consulares.
        </p>
        <Link
          href="/faq"
          className="home-action inline-flex min-h-12 items-center gap-3 rounded-xl bg-[#001A5E] px-6 py-3 text-base font-semibold text-[#FFFFFF] no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001A5E]"
        >
          Ver todas las preguntas
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

/** Preserves the paid-session copy for reuse on the paid consultation page. */
export function HomeOriginalPaidSessionCTA() {
  return (
    <section className="home-original-paid-session bg-[#001A5E] px-5 py-16 sm:px-8 sm:py-20">
      <div className="home-container mx-auto w-full max-w-[1200px] text-center">
        <h2 className="home-heading mb-4 text-[32px] font-bold leading-[1.15] tracking-[-0.03em] text-[#FFFFFF] [font-family:'Plus_Jakarta_Sans',sans-serif] sm:text-[40px]">
          Reserva tu sesión pagada
        </h2>
        <p className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed text-[#FFFFFF]">
          Reserva directamente en mi calendario de Google. Solo $50 por 30
          minutos. Si contratas un servicio después, se descuenta del monto a
          pagar.
        </p>
        <Link
          href="/consulta-pagada"
          className="home-action inline-flex min-h-12 items-center gap-3 rounded-xl bg-[#FFFFFF] px-6 py-3 text-base font-semibold text-[#001A5E] no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF]"
        >
          Reserva ahora
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export function HomeOriginalContactCTA() {
  return <CTASection />;
}
