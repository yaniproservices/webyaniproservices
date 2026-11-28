/**
 * Sobre Mí Page — Yani Pro Services & Travel
 * Design: "Puente Dorado" — Personal, warm, trust-building
 * Historia real de Yani: breve, inspiradora, con credibilidad
 */
import { Heart, Award, Users, Star } from "lucide-react";
import Layout from "@/components/Layout";
import CTASection from "@/components/CTASection";
import ClientsCounterSection from "@/components/ClientsCounterSection";
import { HomeOriginalIntroduction, HomeValues, HomeOriginalContactCTA } from "@/components/HomeSupportingContent";

export default function SobreMi() {
  return (
    <Layout>
      {/* Hero — Personal */}
      <section className="section-padding overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Portrait */}
            <div className="relative">
              <img
                src="/manus-storage/yani-blue-optimized_a8898391.webp"
                alt="Yani — Fundadora de Yani Pro Services & Travel LLC"
                width={1000}
                height={1000}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="w-full max-w-md mx-auto rounded-2xl shadow-2xl shadow-[#001A5E]/10"
              />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-4 border-l-4 border-[#F1BB4C] rounded-bl-2xl" />
              <div className="absolute -top-4 -right-4 w-24 h-24 border-t-4 border-r-4 border-[#F1BB4C] rounded-tr-2xl" />
            </div>

            {/* Text */}
            <div>
              <span className="gold-line mb-6" />
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Hola, soy <span className="text-[#F1BB4C]">Yani</span>
              </h1>
              <p className="text-sm text-[#F1BB4C] font-semibold font-[Source_Sans_3] uppercase tracking-wider mb-4">
                +3 años de experiencia como preparadora de formas migratorias
              </p>
              <div className="space-y-4 text-[#001A5E]/70 text-lg">
                <p>
                  Más de 3 años acompañando a familias con sus trámites migratorios… pero mi verdadera experiencia empezó mucho antes: viviendo en carne propia lo que hoy te ayudo a superar.
                </p>
                <p>
                  Mi camino no fue fácil: empecé con un I-220A, me negaron una residencia, obtuve un parole y, con perseverancia, volví a aplicar hasta lograrlo. <strong className="text-[#001A5E]">Hoy soy ciudadana americana — y si yo pude salir adelante, quiero acompañarte para que tú también lo logres.</strong>
                </p>
                <p>
                  De esa travesía nació YANI Pro Services & Travel LLC. No empezó en una oficina ni con grandes recursos, sino en la mesa de mi casa, con una computadora y la determinación de entender el proceso para ayudar primero a mi familia… y después a muchas más personas.
                </p>
                <p>
                  Hoy mi misión es clara: acompañarte de verdad. Preparo tus formularios de inmigración y tus impuestos con compromiso y empatía, porque sé lo que es estar del otro lado — sentir la incertidumbre… y también la esperanza.
                </p>
                <p className="font-[Playfair_Display] text-[#001A5E] text-xl italic">
                  Aquí cada historia se escribe con dignidad y con la oportunidad de un futuro mejor. La tuya también.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <span className="gold-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Cómo trabajo
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="flex gap-4 p-6 bg-[#F8F6F1] rounded-xl">
              <div className="w-12 h-12 rounded-full bg-[#F1BB4C]/10 flex items-center justify-center shrink-0">
                <Heart size={22} className="text-[#F1BB4C]" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">Empatía real</h3>
                <p className="text-[#001A5E]/60 text-sm">
                  Viví el proceso en carne propia. Entiendo tus miedos, tus dudas y tu urgencia porque yo estuve ahí.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-6 bg-[#F8F6F1] rounded-xl">
              <div className="w-12 h-12 rounded-full bg-[#F1BB4C]/10 flex items-center justify-center shrink-0">
                <Award size={22} className="text-[#F1BB4C]" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">Experiencia</h3>
                <p className="text-[#001A5E]/60 text-sm">
                  Más de 3 años preparando formularios migratorios con precisión y dedicación en cada caso.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-6 bg-[#F8F6F1] rounded-xl">
              <div className="w-12 h-12 rounded-full bg-[#F1BB4C]/10 flex items-center justify-center shrink-0">
                <Users size={22} className="text-[#F1BB4C]" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">Compromiso</h3>
                <p className="text-[#001A5E]/60 text-sm">
                  Cada historia merece escribirse con dignidad. Trabajo contigo hasta que logres tu objetivo.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-6 bg-[#F8F6F1] rounded-xl">
              <div className="w-12 h-12 rounded-full bg-[#F1BB4C]/10 flex items-center justify-center shrink-0">
                <Star size={22} className="text-[#F1BB4C]" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">Transparencia</h3>
                <p className="text-[#001A5E]/60 text-sm">
                  Te explico todo con claridad: qué puedo hacer por ti, cuánto cuesta y qué esperar. Sin sorpresas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <blockquote className="text-2xl md:text-3xl font-[Playfair_Display] text-[#001A5E] italic leading-relaxed">
              "Cada historia merece escribirse con dignidad y con la oportunidad de alcanzar un futuro mejor."
            </blockquote>
            <p className="mt-4 text-[#F1BB4C] font-semibold font-[Source_Sans_3]">— Yani</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <HomeOriginalIntroduction />
      <HomeValues />
      <ClientsCounterSection />
      <HomeOriginalContactCTA />
      <CTASection
        title="¿Quieres que trabajemos juntos?"
        subtitle="Escríbeme y cuéntame tu situación. La primera conversación es gratis y sin compromiso."
      />
    </Layout>
  );
}
