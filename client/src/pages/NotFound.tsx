/**
 * 404 Page — Yani Pro Services & Travel
 */
import { Link } from "wouter";
import { Home } from "lucide-react";
import Layout from "@/components/Layout";

export default function NotFound() {
  return (
    <Layout>
      <section className="section-padding">
        <div className="container text-center">
          <span className="text-8xl font-bold font-[Playfair_Display] text-[#001A5E]/10">404</span>
          <h1 className="text-3xl md:text-4xl font-bold mt-4 mb-4">
            Página no encontrada
          </h1>
          <p className="text-[#001A5E]/60 text-lg mb-8 max-w-md mx-auto">
            Lo siento, la página que buscas no existe o ha sido movida. Pero no te preocupes, puedo ayudarte a encontrar lo que necesitas.
          </p>
          <Link href="/" className="btn-primary no-underline inline-flex">
            <Home size={18} />
            Volver al inicio
          </Link>
        </div>
      </section>
    </Layout>
  );
}
