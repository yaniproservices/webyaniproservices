/**
 * Agendar Cita Page — Yani Pro Services & Travel
 * Public page for clients to book an appointment
 */
import { useState, useMemo } from "react";
import { Calendar, Clock, CheckCircle2, ArrowLeft, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import Layout from "@/components/Layout";
import { trpc } from "@/lib/trpc";

const serviceOptions = [
  "Migratorio USCIS",
  "Extranjería España",
  "Consulado Cubano",
  "Taxes",
  "Mociones Pro Se",
  "Otro",
];

export default function AgendarCita() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedSlotId, setSelectedSlotId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  // Calculate date range: next 30 days
  const [rangeFrom] = useState(() => Date.now());
  const rangeTo = useMemo(() => rangeFrom + 30 * 24 * 60 * 60 * 1000, [rangeFrom]);

  const { data: availableSlots, isLoading, error: slotsError } = trpc.appointments.getAvailable.useQuery({
    from: rangeFrom,
    to: rangeTo,
  });

  const bookMutation = trpc.appointments.book.useMutation({
    onSuccess: () => {
      setStep(3);
      toast.success("Cita agendada correctamente");
    },
    onError: (error) => {
      toast.error(error.message || "Error al agendar la cita. Intenta de nuevo.");
    },
  });

  // Group slots by date
  const slotsByDate = useMemo(() => {
    if (!availableSlots) return {};
    const grouped: Record<string, typeof availableSlots> = {};
    for (const slot of availableSlots) {
      const dateKey = new Date(slot.startTime).toLocaleDateString("es-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
      if (!grouped[dateKey]) grouped[dateKey] = [];
      grouped[dateKey].push(slot);
    }
    return grouped;
  }, [availableSlots]);

  const selectedSlot = availableSlots?.find((s) => s.id === selectedSlotId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlotId) return;

    bookMutation.mutate({
      timeSlotId: selectedSlotId,
      name: formData.name,
      email: formData.email,
      phone: formData.phone || undefined,
      service: formData.service || undefined,
      message: formData.message || undefined,
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <Layout>
      <section className="section-padding">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="text-center mb-10">
              <span className="gold-line mx-auto mb-6" />
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Agenda tu <span className="text-[#F1BB4C]">consulta</span>
              </h1>
              <p className="text-lg text-[#001A5E]/70 max-w-xl mx-auto">
                Selecciona un horario disponible y completa tus datos. La primera consulta es gratis.
              </p>
            </div>

            {/* Steps Indicator */}
            <div className="flex items-center justify-center gap-3 mb-10">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                      step >= s
                        ? "bg-[#F1BB4C] text-[#001A5E]"
                        : "bg-[#001A5E]/10 text-[#001A5E]/40"
                    }`}
                  >
                    {step > s ? <CheckCircle2 size={16} /> : s}
                  </div>
                  {s < 3 && (
                    <div className={`w-12 h-0.5 ${step > s ? "bg-[#F1BB4C]" : "bg-[#001A5E]/10"}`} />
                  )}
                </div>
              ))}
            </div>

            {/* Step 1: Select Time Slot */}
            {step === 1 && (
              <div>
                <h2 className="text-2xl font-bold text-[#001A5E] mb-6 flex items-center gap-2">
                  <Calendar size={22} className="text-[#F1BB4C]" />
                  Selecciona un horario
                </h2>

                {isLoading ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="h-20 bg-[#F8F6F1] rounded-xl animate-pulse" />
                    ))}
                  </div>
                ) : slotsError ? (
                  <div className="text-center py-16 bg-red-50 rounded-2xl border border-red-100">
                    <p className="text-red-600 font-medium">Error al cargar los horarios disponibles.</p>
                    <p className="text-red-500/70 text-sm mt-1">Por favor, intenta de nuevo más tarde o contáctame por WhatsApp.</p>
                  </div>
                ) : Object.keys(slotsByDate).length > 0 ? (
                  <div className="space-y-6">
                    {Object.entries(slotsByDate).map(([date, slots]) => (
                      <div key={date}>
                        <h3 className="text-sm font-semibold text-[#001A5E]/70 mb-3 capitalize">
                          {date}
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                          {slots.map((slot) => {
                            const time = new Date(slot.startTime);
                            const isSelected = selectedSlotId === slot.id;
                            return (
                              <button
                                key={slot.id}
                                onClick={() => setSelectedSlotId(slot.id)}
                                className={`p-3 rounded-lg border text-center transition-all ${
                                  isSelected
                                    ? "border-[#F1BB4C] bg-[#F1BB4C]/10 ring-2 ring-[#F1BB4C]/30"
                                    : "border-[#001A5E]/10 bg-white hover:border-[#F1BB4C]/40 hover:bg-[#F8F6F1]"
                                }`}
                              >
                                <span className="text-sm font-semibold text-[#001A5E]">
                                  {time.toLocaleTimeString("es-US", {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}
                                </span>
                                <span className="block text-xs text-[#001A5E]/50 mt-0.5">
                                  {slot.durationMinutes} min
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}

                    <div className="flex justify-end pt-4">
                      <button
                        onClick={() => setStep(2)}
                        disabled={!selectedSlotId}
                        className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Continuar
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-16 bg-[#F8F6F1] rounded-2xl">
                    <Calendar size={40} className="text-[#001A5E]/20 mx-auto mb-3" />
                    <h3 className="text-xl font-bold text-[#001A5E] mb-2">
                      No hay horarios disponibles
                    </h3>
                    <p className="text-[#001A5E]/60 max-w-md mx-auto">
                      En este momento no hay horarios abiertos. Puedes contactarme directamente por WhatsApp para coordinar una cita.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Step 2: Fill Form */}
            {step === 2 && (
              <div>
                <h2 className="text-2xl font-bold text-[#001A5E] mb-2 flex items-center gap-2">
                  <Clock size={22} className="text-[#F1BB4C]" />
                  Completa tus datos
                </h2>

                {selectedSlot && (
                  <div className="bg-[#F1BB4C]/10 rounded-lg p-4 mb-6 flex items-center gap-3">
                    <Calendar size={18} className="text-[#F1BB4C]" />
                    <span className="text-sm text-[#001A5E]">
                      <strong>Horario seleccionado:</strong>{" "}
                      {new Date(selectedSlot.startTime).toLocaleDateString("es-US", {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                      })}{" "}
                      a las{" "}
                      {new Date(selectedSlot.startTime).toLocaleTimeString("es-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-[#001A5E] mb-2">
                        Nombre completo *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        minLength={2}
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-[#001A5E]/10 bg-[#F8F6F1] focus:border-[#F1BB4C] focus:ring-2 focus:ring-[#F1BB4C]/20 outline-none transition-all text-[#001A5E]"
                        placeholder="Tu nombre"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-[#001A5E] mb-2">
                        Correo electrónico *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-[#001A5E]/10 bg-[#F8F6F1] focus:border-[#F1BB4C] focus:ring-2 focus:ring-[#F1BB4C]/20 outline-none transition-all text-[#001A5E]"
                        placeholder="tu@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-[#001A5E] mb-2">
                        Teléfono (opcional)
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-[#001A5E]/10 bg-[#F8F6F1] focus:border-[#F1BB4C] focus:ring-2 focus:ring-[#F1BB4C]/20 outline-none transition-all text-[#001A5E]"
                        placeholder="+1 (000) 000-0000"
                      />
                    </div>
                    <div>
                      <label htmlFor="service" className="block text-sm font-semibold text-[#001A5E] mb-2">
                        Servicio de interés
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-[#001A5E]/10 bg-[#F8F6F1] focus:border-[#F1BB4C] focus:ring-2 focus:ring-[#F1BB4C]/20 outline-none transition-all text-[#001A5E]"
                      >
                        <option value="">Selecciona un servicio</option>
                        {serviceOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-[#001A5E] mb-2">
                      Nota adicional (opcional)
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-[#001A5E]/10 bg-[#F8F6F1] focus:border-[#F1BB4C] focus:ring-2 focus:ring-[#F1BB4C]/20 outline-none transition-all text-[#001A5E] resize-none"
                      placeholder="¿Algo que deba saber antes de la consulta?"
                    />
                  </div>

                  <div className="flex justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="btn-secondary"
                    >
                      <ArrowLeft size={16} />
                      Volver
                    </button>
                    <button
                      type="submit"
                      disabled={bookMutation.isPending}
                      className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {bookMutation.isPending ? "Agendando..." : "Confirmar cita"}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Step 3: Confirmation */}
            {step === 3 && (
              <div className="text-center py-12 bg-[#F8F6F1] rounded-2xl">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={32} className="text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-[#001A5E] mb-2">Cita confirmada</h2>
                <p className="text-[#001A5E]/60 max-w-md mx-auto mb-2">
                  Gracias, {formData.name}. Tu cita ha sido agendada correctamente.
                </p>
                {selectedSlot && (
                  <p className="text-[#001A5E] font-medium mb-6">
                    {new Date(selectedSlot.startTime).toLocaleDateString("es-US", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                    })}{" "}
                    a las{" "}
                    {new Date(selectedSlot.startTime).toLocaleTimeString("es-US", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                )}
                <p className="text-sm text-[#001A5E]/50 max-w-md mx-auto">
                  Me pondré en contacto contigo para confirmar los detalles de la cita.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
