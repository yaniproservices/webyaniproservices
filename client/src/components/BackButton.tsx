/**
 * BackButton Component — Floating back button visible on all pages except home
 * Permite volver a la página anterior desde cualquier página
 */
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function BackButton() {
  const [location] = useLocation();

  // No mostrar el botón en la página principal
  if (location === "/") {
    return null;
  }

  const handleBack = () => {
    window.history.back();
  };

  return (
    <button
      onClick={handleBack}
      className="fixed top-20 left-4 z-40 w-12 h-12 rounded-full bg-[#001A5E] hover:bg-[#001A5E]/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center card-hover-lift"
      title="Volver atrás"
      aria-label="Volver atrás"
    >
      <ArrowLeft size={20} />
    </button>
  );
}
