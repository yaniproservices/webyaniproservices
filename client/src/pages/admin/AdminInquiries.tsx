import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { MessageSquare, Mail, Phone, Clock, ChevronDown, ChevronUp } from "lucide-react";

type InquiryStatus = "new" | "read" | "replied" | "archived";

const statusLabels: Record<InquiryStatus, string> = {
  new: "Nueva",
  read: "Leída",
  replied: "Respondida",
  archived: "Archivada",
};

const statusColors: Record<InquiryStatus, string> = {
  new: "bg-blue-100 text-blue-700",
  read: "bg-yellow-100 text-yellow-700",
  replied: "bg-green-100 text-green-700",
  archived: "bg-gray-100 text-gray-700",
};

export default function AdminInquiries() {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [filterStatus, setFilterStatus] = useState<InquiryStatus | "all">("all");

  const utils = trpc.useUtils();
  const { data: inquiries, isLoading, error } = trpc.admin.listInquiries.useQuery();

  const updateStatus = trpc.admin.updateInquiryStatus.useMutation({
    onSuccess: () => {
      utils.admin.listInquiries.invalidate();
      toast.success("Estado actualizado");
    },
    onError: (error) => {
      toast.error(error.message || "Error al actualizar");
    },
  });

  const filteredInquiries = inquiries?.filter(
    (i) => filterStatus === "all" || i.status === filterStatus
  );

  const handleStatusChange = (id: number, status: InquiryStatus) => {
    updateStatus.mutate({ id, status });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#001A5E]">Consultas</h1>
          <p className="text-[#001A5E]/60 mt-1">Gestiona las consultas recibidas de tus clientes.</p>
        </div>

        {/* Filter */}
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value as InquiryStatus | "all")}
          className="px-4 py-2 rounded-lg border border-[#001A5E]/10 bg-white text-sm text-[#001A5E] focus:border-[#F1BB4C] outline-none"
        >
          <option value="all">Todas</option>
          <option value="new">Nuevas</option>
          <option value="read">Leídas</option>
          <option value="replied">Respondidas</option>
          <option value="archived">Archivadas</option>
        </select>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-20 bg-white rounded-xl animate-pulse border border-[#001A5E]/5" />
          ))}
        </div>
      ) : error ? (
        <div className="text-center py-12 bg-red-50 rounded-xl border border-red-100">
          <p className="text-red-600 font-medium">Error al cargar las consultas.</p>
          <p className="text-red-500/70 text-sm mt-1">{error.message}</p>
        </div>
      ) : filteredInquiries && filteredInquiries.length > 0 ? (
        <div className="space-y-3">
          {filteredInquiries.map((inquiry) => (
            <div
              key={inquiry.id}
              className="bg-white rounded-xl border border-[#001A5E]/5 overflow-hidden transition-all"
            >
              {/* Header */}
              <button
                onClick={() => {
                  setExpandedId(expandedId === inquiry.id ? null : inquiry.id);
                  if (inquiry.status === "new") {
                    handleStatusChange(inquiry.id, "read");
                  }
                }}
                className="w-full flex items-center justify-between p-4 hover:bg-[#F8F6F1]/50 transition-colors text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#001A5E]/5 flex items-center justify-center shrink-0">
                    <MessageSquare size={18} className="text-[#001A5E]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#001A5E]">{inquiry.name}</p>
                    <p className="text-xs text-[#001A5E]/50">
                      {inquiry.service || "General"} • {new Date(inquiry.createdAt).toLocaleDateString("es-US")}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[inquiry.status as InquiryStatus]}`}>
                    {statusLabels[inquiry.status as InquiryStatus]}
                  </span>
                  {expandedId === inquiry.id ? (
                    <ChevronUp size={16} className="text-[#001A5E]/40" />
                  ) : (
                    <ChevronDown size={16} className="text-[#001A5E]/40" />
                  )}
                </div>
              </button>

              {/* Expanded Content */}
              {expandedId === inquiry.id && (
                <div className="px-4 pb-4 border-t border-[#001A5E]/5">
                  <div className="pt-4 space-y-4">
                    {/* Contact Info */}
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-2 text-[#001A5E]/70">
                        <Mail size={14} />
                        <a href={`mailto:${inquiry.email}`} className="hover:text-[#F1BB4C]">
                          {inquiry.email}
                        </a>
                      </div>
                      {inquiry.phone && (
                        <div className="flex items-center gap-2 text-[#001A5E]/70">
                          <Phone size={14} />
                          <a href={`tel:${inquiry.phone}`} className="hover:text-[#F1BB4C]">
                            {inquiry.phone}
                          </a>
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-[#001A5E]/70">
                        <Clock size={14} />
                        {new Date(inquiry.createdAt).toLocaleString("es-US")}
                      </div>
                    </div>

                    {/* Message */}
                    <div className="bg-[#F8F6F1] rounded-lg p-4">
                      <p className="text-sm text-[#001A5E]/80 whitespace-pre-wrap">{inquiry.message}</p>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-2">
                      {(["new", "read", "replied", "archived"] as InquiryStatus[])
                        .filter((s) => s !== inquiry.status)
                        .map((status) => (
                          <button
                            key={status}
                            onClick={() => handleStatusChange(inquiry.id, status)}
                            disabled={updateStatus.isPending}
                            className={`text-xs px-3 py-1.5 rounded-lg font-medium border transition-colors hover:opacity-80 disabled:opacity-50 ${statusColors[status]} border-transparent`}
                          >
                            Marcar como {statusLabels[status].toLowerCase()}
                          </button>
                        ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-xl border border-[#001A5E]/5">
          <MessageSquare size={40} className="text-[#001A5E]/20 mx-auto mb-3" />
          <p className="text-[#001A5E]/50">No hay consultas {filterStatus !== "all" ? `con estado "${statusLabels[filterStatus]}"` : ""}.</p>
        </div>
      )}
    </div>
  );
}
