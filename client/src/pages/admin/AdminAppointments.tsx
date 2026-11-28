import { useState, useMemo } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Calendar, Plus, Trash2, Clock, User, Mail, Phone } from "lucide-react";

type AppointmentStatus = "confirmed" | "cancelled" | "completed";

const statusLabels: Record<AppointmentStatus, string> = {
  confirmed: "Confirmada",
  cancelled: "Cancelada",
  completed: "Completada",
};

const statusColors: Record<AppointmentStatus, string> = {
  confirmed: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
  completed: "bg-blue-100 text-blue-700",
};

export default function AdminAppointments() {
  const [showCreateSlots, setShowCreateSlots] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [slotTimes, setSlotTimes] = useState<string[]>([""]);
  const [duration, setDuration] = useState(30);

  const utils = trpc.useUtils();

  // Get slots for the next 60 days
  const [rangeFrom] = useState(() => Date.now());
  const rangeTo = useMemo(() => rangeFrom + 60 * 24 * 60 * 60 * 1000, [rangeFrom]);

  const { data: appointments, isLoading: loadingAppointments, error: appointmentsError } = trpc.admin.listAppointments.useQuery();
  const { data: slots, isLoading: loadingSlots, error: slotsError } = trpc.admin.getSlots.useQuery({ from: rangeFrom, to: rangeTo });

  const createSlots = trpc.admin.createTimeSlots.useMutation({
    onSuccess: () => {
      utils.admin.getSlots.invalidate();
      toast.success("Horarios creados correctamente");
      setShowCreateSlots(false);
      setSlotTimes([""]);
      setSelectedDate("");
    },
    onError: (error) => {
      toast.error(error.message || "Error al crear horarios");
    },
  });

  const deleteSlot = trpc.admin.deleteTimeSlot.useMutation({
    onSuccess: () => {
      utils.admin.getSlots.invalidate();
      toast.success("Horario eliminado");
    },
    onError: (error) => {
      toast.error(error.message || "Error al eliminar");
    },
  });

  const updateAppointmentStatus = trpc.admin.updateAppointmentStatus.useMutation({
    onSuccess: () => {
      utils.admin.listAppointments.invalidate();
      utils.admin.getSlots.invalidate();
      toast.success("Estado de cita actualizado");
    },
    onError: (error) => {
      toast.error(error.message || "Error al actualizar");
    },
  });

  const handleCreateSlots = () => {
    if (!selectedDate) {
      toast.error("Selecciona una fecha");
      return;
    }

    const validTimes = slotTimes.filter((t) => t !== "");
    if (validTimes.length === 0) {
      toast.error("Agrega al menos un horario");
      return;
    }

    const slotsToCreate = validTimes.map((time) => {
      const [hours, minutes] = time.split(":").map(Number);
      const date = new Date(selectedDate);
      date.setHours(hours, minutes, 0, 0);
      return {
        startTime: date.getTime(),
        durationMinutes: duration,
      };
    });

    createSlots.mutate({ slots: slotsToCreate });
  };

  const availableSlots = slots?.filter((s) => s.isAvailable) ?? [];
  const bookedSlots = slots?.filter((s) => !s.isAvailable) ?? [];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#001A5E]">Citas</h1>
          <p className="text-[#001A5E]/60 mt-1">Gestiona horarios disponibles y citas agendadas.</p>
        </div>
        <button
          onClick={() => setShowCreateSlots(!showCreateSlots)}
          className="btn-primary text-sm"
        >
          <Plus size={16} />
          Crear horarios
        </button>
      </div>

      {/* Create Slots Form */}
      {showCreateSlots && (
        <div className="bg-white rounded-xl border border-[#001A5E]/5 p-6">
          <h3 className="font-bold text-[#001A5E] mb-4">Crear horarios disponibles</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#001A5E] mb-1">Fecha</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full px-3 py-2 rounded-lg border border-[#001A5E]/10 bg-[#F8F6F1] focus:border-[#F1BB4C] outline-none text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#001A5E] mb-1">Duración (min)</label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg border border-[#001A5E]/10 bg-[#F8F6F1] focus:border-[#F1BB4C] outline-none text-sm"
                >
                  <option value={15}>15 minutos</option>
                  <option value={30}>30 minutos</option>
                  <option value={45}>45 minutos</option>
                  <option value={60}>60 minutos</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#001A5E] mb-2">Horarios</label>
              <div className="space-y-2">
                {slotTimes.map((time, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <input
                      type="time"
                      value={time}
                      onChange={(e) => {
                        const newTimes = [...slotTimes];
                        newTimes[index] = e.target.value;
                        setSlotTimes(newTimes);
                      }}
                      className="px-3 py-2 rounded-lg border border-[#001A5E]/10 bg-[#F8F6F1] focus:border-[#F1BB4C] outline-none text-sm"
                    />
                    {slotTimes.length > 1 && (
                      <button
                        onClick={() => setSlotTimes(slotTimes.filter((_, i) => i !== index))}
                        className="text-red-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  onClick={() => setSlotTimes([...slotTimes, ""])}
                  className="text-sm text-[#F1BB4C] font-medium hover:underline"
                >
                  + Agregar otro horario
                </button>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleCreateSlots}
                disabled={createSlots.isPending}
                className="btn-primary text-sm disabled:opacity-50"
              >
                {createSlots.isPending ? "Creando..." : "Crear horarios"}
              </button>
              <button
                onClick={() => setShowCreateSlots(false)}
                className="btn-secondary text-sm"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Available Slots */}
      <div className="bg-white rounded-xl border border-[#001A5E]/5 p-6">
        <h2 className="text-lg font-bold text-[#001A5E] mb-4 flex items-center gap-2">
          <Clock size={18} className="text-[#F1BB4C]" />
          Horarios disponibles ({availableSlots.length})
        </h2>
        {loadingSlots ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-10 bg-[#F8F6F1] rounded-lg animate-pulse" />
            ))}
          </div>
        ) : slotsError ? (
          <div className="text-center py-6 bg-red-50 rounded-lg border border-red-100">
            <p className="text-red-600 text-sm font-medium">Error al cargar horarios.</p>
          </div>
        ) : availableSlots.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {availableSlots.map((slot) => {
              const date = new Date(slot.startTime);
              return (
                <div
                  key={slot.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-[#F8F6F1] text-sm"
                >
                  <div>
                    <p className="font-medium text-[#001A5E]">
                      {date.toLocaleDateString("es-US", { weekday: "short", month: "short", day: "numeric" })}
                    </p>
                    <p className="text-xs text-[#001A5E]/50">
                      {date.toLocaleTimeString("es-US", { hour: "2-digit", minute: "2-digit" })} • {slot.durationMinutes} min
                    </p>
                  </div>
                  <button
                    onClick={() => deleteSlot.mutate({ id: slot.id })}
                    disabled={deleteSlot.isPending}
                    className="text-red-400 hover:text-red-600 transition-colors p-1"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-[#001A5E]/50 text-center py-6 text-sm">No hay horarios disponibles. Crea algunos para que tus clientes puedan agendar.</p>
        )}
      </div>

      {/* Appointments List */}
      <div className="bg-white rounded-xl border border-[#001A5E]/5 p-6">
        <h2 className="text-lg font-bold text-[#001A5E] mb-4 flex items-center gap-2">
          <Calendar size={18} className="text-[#F1BB4C]" />
          Citas agendadas
        </h2>
        {loadingAppointments ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-[#F8F6F1] rounded-lg animate-pulse" />
            ))}
          </div>
        ) : appointmentsError ? (
          <div className="text-center py-6 bg-red-50 rounded-lg border border-red-100">
            <p className="text-red-600 text-sm font-medium">Error al cargar citas.</p>
          </div>
        ) : appointments && appointments.length > 0 ? (
          <div className="space-y-3">
            {appointments.map(({ appointment, timeSlot }) => {
              const slotDate = new Date(timeSlot.startTime);
              return (
                <div
                  key={appointment.id}
                  className="p-4 rounded-lg bg-[#F8F6F1] border border-[#001A5E]/5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <User size={14} className="text-[#001A5E]/50" />
                        <span className="font-medium text-[#001A5E]">{appointment.name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[appointment.status as AppointmentStatus]}`}>
                          {statusLabels[appointment.status as AppointmentStatus]}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-[#001A5E]/60">
                        <span className="flex items-center gap-1">
                          <Calendar size={12} />
                          {slotDate.toLocaleDateString("es-US", { weekday: "long", month: "long", day: "numeric" })}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={12} />
                          {slotDate.toLocaleTimeString("es-US", { hour: "2-digit", minute: "2-digit" })}
                        </span>
                        <span className="flex items-center gap-1">
                          <Mail size={12} />
                          {appointment.email}
                        </span>
                        {appointment.phone && (
                          <span className="flex items-center gap-1">
                            <Phone size={12} />
                            {appointment.phone}
                          </span>
                        )}
                      </div>
                      {appointment.service && (
                        <p className="text-xs text-[#001A5E]/50">Servicio: {appointment.service}</p>
                      )}
                    </div>

                    {appointment.status === "confirmed" && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => updateAppointmentStatus.mutate({ id: appointment.id, status: "completed" })}
                          disabled={updateAppointmentStatus.isPending}
                          className="text-xs px-3 py-1.5 rounded-lg bg-blue-100 text-blue-700 font-medium hover:bg-blue-200 transition-colors disabled:opacity-50"
                        >
                          Completar
                        </button>
                        <button
                          onClick={() => updateAppointmentStatus.mutate({ id: appointment.id, status: "cancelled" })}
                          disabled={updateAppointmentStatus.isPending}
                          className="text-xs px-3 py-1.5 rounded-lg bg-red-100 text-red-700 font-medium hover:bg-red-200 transition-colors disabled:opacity-50"
                        >
                          Cancelar
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-[#001A5E]/50 text-center py-8 text-sm">No hay citas agendadas aún.</p>
        )}
      </div>
    </div>
  );
}
