/**
 * Clients Counter Section Component
 * Contadores animados que se activan al entrar en el viewport (Intersection Observer)
 */
import { useEffect, useRef, useState } from "react";
import { Users, TrendingUp, Award, Star } from "lucide-react";

interface StatConfig {
  icon: React.ElementType;
  target: number;
  suffix: string;
  label: string;
  description: string;
  color: string;
}

const stats: StatConfig[] = [
  {
    icon: Users,
    target: 500,
    suffix: "+",
    label: "Clientes Atendidos",
    description: "Personas que han confiado en mí para resolver sus trámites",
    color: "#001A5E",
  },
  {
    icon: TrendingUp,
    target: 98,
    suffix: "%",
    label: "Tasa de Éxito",
    description: "Casos completados satisfactoriamente",
    color: "#F1BB4C",
  },
  {
    icon: Award,
    target: 3,
    suffix: "+",
    label: "Años de Experiencia",
    description: "Dedicados a trámites migratorios y consulares",
    color: "#001A5E",
  },
  {
    icon: Star,
    target: 5,
    suffix: "★",
    label: "Calificación Promedio",
    description: "Valoración de clientes satisfechos",
    color: "#F1BB4C",
  },
];

function useCountUp(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [active, target, duration]);

  return count;
}

function StatCard({ stat, index, active }: { stat: StatConfig; index: number; active: boolean }) {
  const count = useCountUp(stat.target, 1800, active);
  const Icon = stat.icon;

  return (
    <div
      className="relative bg-white rounded-2xl p-8 border border-[#001A5E]/10 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 text-center overflow-hidden group"
      style={{
        opacity: active ? 1 : 0,
        transform: active ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.6s ease ${index * 0.12}s, transform 0.6s cubic-bezier(0.23,1,0.32,1) ${index * 0.12}s, box-shadow 0.3s ease`,
      }}
    >
      {/* Fondo decorativo */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${stat.color}08 0%, transparent 70%)`,
        }}
      />

      {/* Icono */}
      <div className="flex justify-center mb-5">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-md"
          style={{ background: `linear-gradient(135deg, ${stat.color}22, ${stat.color}0a)` }}
        >
          <Icon size={30} style={{ color: stat.color }} />
        </div>
      </div>

      {/* Número animado */}
      <div className="mb-3">
        <p
          className="text-5xl md:text-6xl font-extrabold tracking-tight leading-none"
          style={{ color: stat.color }}
        >
          {count}
          <span className="text-3xl">{stat.suffix}</span>
        </p>
      </div>

      {/* Etiqueta */}
      <p className="text-base font-bold text-[#001A5E] mb-2">{stat.label}</p>
      <p className="text-sm text-[#001A5E]/55 leading-relaxed">{stat.description}</p>

      {/* Línea inferior decorativa */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, transparent, ${stat.color}60, transparent)` }}
      />
    </div>
  );
}

export default function ClientsCounterSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-gradient-to-b from-white to-[#F8F6F1]">
      <div className="container">
        <div className="max-w-5xl mx-auto">

          {/* Header */}
          <div className="text-center mb-12">
            <span className="gold-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#001A5E]">
              Números que Hablan
            </h2>
            <p className="text-[#001A5E]/70 text-lg">
              Resultados reales de años dedicados a ayudar personas como tú
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {stats.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} index={i} active={active} />
            ))}
          </div>

          {/* Trust Message */}
          <div
            className="mt-12 rounded-2xl p-8 border border-[#001A5E]/10 text-center"
            style={{
              background: "linear-gradient(135deg, #001A5E08, #F1BB4C08)",
              opacity: active ? 1 : 0,
              transform: active ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.7s ease 0.55s, transform 0.7s ease 0.55s",
            }}
          >
            <p className="text-[#001A5E]/70 text-lg">
              Cada número representa una persona que confió en mí, y cada caso es tan importante como el primero.{" "}
              <strong className="text-[#001A5E]">Tu éxito es mi compromiso.</strong>
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
