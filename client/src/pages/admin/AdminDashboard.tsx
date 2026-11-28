import { trpc } from "@/lib/trpc";
import { MessageSquare, Calendar, Clock, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
  const { data: inquiries, isLoading: loadingInquiries } = trpc.admin.listInquiries.useQuery();
  const { data: appointments, isLoading: loadingAppointments } = trpc.admin.listAppointments.useQuery();

  const newInquiries = inquiries?.filter((i) => i.status === "new").length ?? 0;
  const totalInquiries = inquiries?.length ?? 0;
  const confirmedAppointments = appointments?.filter((a) => a.appointment.status === "confirmed").length ?? 0;
  const totalAppointments = appointments?.length ?? 0;

  const isLoading = loadingInquiries || loadingAppointments;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#001A5E]">Panel de Administración</h1>
        <p className="text-[#001A5E]/60 mt-1">Resumen de tu actividad y consultas recientes.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={MessageSquare}
          label="Consultas nuevas"
          value={isLoading ? "..." : String(newInquiries)}
          color="text-blue-600"
          bg="bg-blue-50"
        />
        <StatCard
          icon={TrendingUp}
          label="Total consultas"
          value={isLoading ? "..." : String(totalInquiries)}
          color="text-emerald-600"
          bg="bg-emerald-50"
        />
        <StatCard
          icon={Calendar}
          label="Citas confirmadas"
          value={isLoading ? "..." : String(confirmedAppointments)}
          color="text-[#F1BB4C]"
          bg="bg-[#F1BB4C]/10"
        />
        <StatCard
          icon={Clock}
          label="Total citas"
          value={isLoading ? "..." : String(totalAppointments)}
          color="text-purple-600"
          bg="bg-purple-50"
        />
      </div>

      {/* Recent Inquiries */}
      <div className="bg-white rounded-xl border border-[#001A5E]/5 p-6">
        <h2 className="text-lg font-bold text-[#001A5E] mb-4">Consultas recientes</h2>
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-12 bg-[#F8F6F1] rounded-lg animate-pulse" />
            ))}
          </div>
        ) : inquiries && inquiries.length > 0 ? (
          <div className="space-y-3">
            {inquiries.slice(0, 5).map((inquiry) => (
              <div
                key={inquiry.id}
                className="flex items-center justify-between p-3 rounded-lg bg-[#F8F6F1] hover:bg-[#F8F6F1]/80 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${inquiry.status === "new" ? "bg-blue-500" : inquiry.status === "read" ? "bg-yellow-500" : "bg-green-500"}`} />
                  <div>
                    <p className="font-medium text-[#001A5E] text-sm">{inquiry.name}</p>
                    <p className="text-xs text-[#001A5E]/50">{inquiry.service || "General"}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    inquiry.status === "new"
                      ? "bg-blue-100 text-blue-700"
                      : inquiry.status === "read"
                      ? "bg-yellow-100 text-yellow-700"
                      : inquiry.status === "replied"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-700"
                  }`}>
                    {inquiry.status === "new" ? "Nueva" : inquiry.status === "read" ? "Leída" : inquiry.status === "replied" ? "Respondida" : "Archivada"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[#001A5E]/50 text-center py-8">No hay consultas aún.</p>
        )}
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  color,
  bg,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  color: string;
  bg: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-[#001A5E]/5 p-5">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-lg ${bg} flex items-center justify-center`}>
          <Icon size={20} className={color} />
        </div>
        <div>
          <p className="text-2xl font-bold text-[#001A5E]">{value}</p>
          <p className="text-xs text-[#001A5E]/50">{label}</p>
        </div>
      </div>
    </div>
  );
}
