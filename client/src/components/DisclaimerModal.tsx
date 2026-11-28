/**
 * DisclaimerModal Component
 * Modal que muestra un disclaimer legal con opción de cierre
 */
import { X } from "lucide-react";
import { useState, useEffect } from "react";

interface DisclaimerModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export default function DisclaimerModal({
  isOpen,
  onClose,
  title = "Aviso Legal Importante",
}: DisclaimerModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-[#001A5E] text-white p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">{title}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#001A5E]/80 rounded-lg transition-colors"
            aria-label="Cerrar"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="bg-[#FEF3E2] border-2 border-[#F1BB4C] rounded-xl p-6 mb-6">
            <p className="text-[#001A5E] text-lg font-bold text-center leading-relaxed">
              I AM NOT AN ATTORNEY LICENSED TO PRACTICE LAW, AND I MAY NOT GIVE LEGAL ADVICE OR ACCEPT FEES FOR LEGAL ADVICE.
            </p>
          </div>

          <div className="space-y-4 text-[#001A5E]/80 text-base leading-relaxed">
            <p>
              Yani Pro Services & Travel ofrece únicamente servicios de
              preparación y organización de documentación. No brindamos asesoría
              legal, no representamos a clientes ante cortes o agencias, y no
              decidimos ni recomendamos qué presentar.
            </p>
            <p>
              Todas las decisiones sobre tu caso son enteramente tuyas. Antes de
              presentar cualquier documento, consulta con un profesional legal
              si lo consideras necesario.
            </p>
            <p className="font-semibold">
              Al continuar, reconoces que entiendes y aceptas esta limitación de
              servicios.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-[#F1BB4C] text-[#001A5E] font-bold rounded-lg hover:bg-[#F1BB4C]/90 transition-colors"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
