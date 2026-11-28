import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertCircle, Plus, ChevronDown, ChevronUp, Trash2, CheckCircle, XCircle } from "lucide-react";

const statusColors: Record<string, string> = {
  initial_consultation: "bg-blue-100 text-blue-800",
  documents_pending: "bg-yellow-100 text-yellow-800",
  in_progress: "bg-purple-100 text-purple-800",
  under_review: "bg-orange-100 text-orange-800",
  completed: "bg-green-100 text-green-800",
  closed: "bg-gray-100 text-gray-800",
};

const statusLabels: Record<string, string> = {
  initial_consultation: "Consulta Inicial",
  documents_pending: "Documentos Pendientes",
  in_progress: "En Proceso",
  under_review: "En Revisión",
  completed: "Completado",
  closed: "Cerrado",
};

const priorityColors: Record<string, string> = {
  low: "bg-green-50 border-green-200",
  medium: "bg-yellow-50 border-yellow-200",
  high: "bg-red-50 border-red-200",
};

const activityTypeIcons: Record<string, string> = {
  status_change: "🔄",
  note: "📝",
  document_request: "📄",
  follow_up: "📞",
};

export default function AdminCases() {
  const utils = trpc.useUtils();
  const { data: cases = [], isLoading, error } = trpc.admin.listCases.useQuery();
  const [expandedCaseId, setExpandedCaseId] = useState<number | null>(null);
  const [showNewCaseDialog, setShowNewCaseDialog] = useState(false);
  const [showActivityDialog, setShowActivityDialog] = useState(false);
  const [selectedCaseId, setSelectedCaseId] = useState<number | null>(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [newCaseData, setNewCaseData] = useState({
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    service: "",
    description: "",
    priority: "medium" as const,
  });
  const [activityData, setActivityData] = useState({
    type: "note" as const,
    content: "",
  });

  const createCaseMutation = trpc.admin.createCase.useMutation({
    onSuccess: () => {
      setNewCaseData({
        clientName: "",
        clientEmail: "",
        clientPhone: "",
        service: "",
        description: "",
        priority: "medium",
      });
      setShowNewCaseDialog(false);
      setSuccessMessage("✅ Caso creado exitosamente");
      setTimeout(() => setSuccessMessage(""), 3000);
      utils.admin.listCases.invalidate();
    },
    onError: (error) => {
      setSuccessMessage(`❌ Error: ${error.message}`);
      setTimeout(() => setSuccessMessage(""), 3000);
    },
  });

  const updateStatusMutation = trpc.admin.updateCaseStatus.useMutation({
    onSuccess: () => {
      setSuccessMessage("✅ Estado actualizado");
      setTimeout(() => setSuccessMessage(""), 3000);
      utils.admin.listCases.invalidate();
    },
    onError: (error) => {
      setSuccessMessage(`❌ Error: ${error.message}`);
      setTimeout(() => setSuccessMessage(""), 3000);
    },
  });

  const addActivityMutation = trpc.admin.addCaseActivity.useMutation({
    onSuccess: () => {
      setActivityData({ type: "note", content: "" });
      setShowActivityDialog(false);
      setSuccessMessage("✅ Actividad agregada");
      setTimeout(() => setSuccessMessage(""), 3000);
      utils.admin.listCases.invalidate();
    },
    onError: (error) => {
      setSuccessMessage(`❌ Error: ${error.message}`);
      setTimeout(() => setSuccessMessage(""), 3000);
    },
  });

  const deleteCaseMutation = trpc.admin.deleteCase.useMutation({
    onSuccess: () => {
      setSuccessMessage("✅ Caso eliminado");
      setTimeout(() => setSuccessMessage(""), 3000);
      utils.admin.listCases.invalidate();
    },
    onError: (error) => {
      setSuccessMessage(`❌ Error: ${error.message}`);
      setTimeout(() => setSuccessMessage(""), 3000);
    },
  });

  const { data: activities = [] } = trpc.admin.getCaseActivities.useQuery(
    { caseId: expandedCaseId || 0 },
    { enabled: !!expandedCaseId }
  );

  const handleCreateCase = async () => {
    if (!newCaseData.clientName || !newCaseData.clientEmail || !newCaseData.service) {
      setSuccessMessage("❌ Por favor completa los campos requeridos");
      setTimeout(() => setSuccessMessage(""), 3000);
      return;
    }
    await createCaseMutation.mutateAsync(newCaseData);
  };

  const handleUpdateStatus = async (caseId: number, newStatus: string) => {
    const caseItem = cases.find((c) => c.id === caseId);
    if (!caseItem) return;
    await updateStatusMutation.mutateAsync({
      id: caseId,
      status: newStatus as any,
    });
  };

  const handleAddActivity = async () => {
    if (!selectedCaseId || !activityData.content) {
      setSuccessMessage("❌ Por favor completa el contenido");
      setTimeout(() => setSuccessMessage(""), 3000);
      return;
    }
    await addActivityMutation.mutateAsync({
      caseId: selectedCaseId,
      type: activityData.type,
      content: activityData.content,
    });
  };

  const handleDeleteCase = async (caseId: number) => {
    if (confirm("¿Estás seguro de que deseas eliminar este caso?")) {
      await deleteCaseMutation.mutateAsync({ id: caseId });
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-[#001A5E]">Seguimiento de Casos</h1>
        </div>
        <div className="text-center py-12 text-[#001A5E]/50">Cargando casos...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-[#001A5E]">Seguimiento de Casos</h1>
        </div>
        <Card className="border-red-200 bg-red-50 p-4">
          <div className="flex gap-3">
            <AlertCircle className="text-red-600 flex-shrink-0" size={20} />
            <div>
              <h3 className="font-semibold text-red-900">Error al cargar casos</h3>
              <p className="text-red-800 text-sm">{error.message}</p>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-[#001A5E]">Seguimiento de Casos</h1>
        <Button onClick={() => setShowNewCaseDialog(true)} className="gap-2">
          <Plus size={16} />
          Nuevo Caso
        </Button>
      </div>

      {successMessage && (
        <Card className={`p-4 ${successMessage.includes("✅") ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}`}>
          <p className={successMessage.includes("✅") ? "text-green-800" : "text-red-800"}>
            {successMessage}
          </p>
        </Card>
      )}

      {cases.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-[#001A5E]/60">No hay casos registrados aún.</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {cases.map((caseItem) => (
            <Card
              key={caseItem.id}
              className={`p-4 cursor-pointer transition-all border-2 ${
                priorityColors[caseItem.priority]
              } hover:shadow-md`}
              onClick={() =>
                setExpandedCaseId(expandedCaseId === caseItem.id ? null : caseItem.id)
              }
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-[#001A5E]">{caseItem.clientName}</h3>
                    <Badge className={statusColors[caseItem.status]}>
                      {statusLabels[caseItem.status]}
                    </Badge>
                    <Badge variant="outline" className="capitalize">
                      {caseItem.priority === "high"
                        ? "🔴 Alta"
                        : caseItem.priority === "medium"
                          ? "🟡 Media"
                          : "🟢 Baja"}
                    </Badge>
                  </div>
                  <p className="text-sm text-[#001A5E]/60">
                    📧 {caseItem.clientEmail} {caseItem.clientPhone && `| 📱 ${caseItem.clientPhone}`}
                  </p>
                  <p className="text-sm text-[#001A5E]/70 mt-1">
                    <strong>Servicio:</strong> {caseItem.service}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {expandedCaseId === caseItem.id ? (
                    <ChevronUp size={20} className="text-[#001A5E]" />
                  ) : (
                    <ChevronDown size={20} className="text-[#001A5E]/50" />
                  )}
                </div>
              </div>

              {expandedCaseId === caseItem.id && (
                <div className="mt-4 pt-4 border-t border-[#001A5E]/10 space-y-4">
                  {caseItem.description && (
                    <div>
                      <p className="text-xs font-semibold text-[#001A5E] mb-1">DESCRIPCIÓN</p>
                      <p className="text-sm text-[#001A5E]/70">{caseItem.description}</p>
                    </div>
                  )}

                  {caseItem.notes && (
                    <div>
                      <p className="text-xs font-semibold text-[#001A5E] mb-1">NOTAS INTERNAS</p>
                      <p className="text-sm text-[#001A5E]/70">{caseItem.notes}</p>
                    </div>
                  )}

                  {/* Activity History */}
                  {activities.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold text-[#001A5E] mb-2">HISTORIAL DE ACTIVIDADES</p>
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {activities.map((activity) => (
                          <div
                            key={activity.id}
                            className="bg-[#001A5E]/5 p-2 rounded text-sm border-l-2 border-[#001A5E]/20"
                          >
                            <div className="flex items-start gap-2">
                              <span className="text-lg">
                                {activityTypeIcons[activity.type] || "📌"}
                              </span>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-[#001A5E] text-xs">
                                  {activity.type === "status_change"
                                    ? `Estado: ${activity.previousStatus} → ${activity.newStatus}`
                                    : activity.type === "document_request"
                                      ? "Solicitud de Documento"
                                      : activity.type === "follow_up"
                                        ? "Seguimiento"
                                        : "Nota"}
                                </p>
                                <p className="text-[#001A5E]/70 text-xs mt-1 break-words">
                                  {activity.content}
                                </p>
                                <p className="text-[#001A5E]/50 text-xs mt-1">
                                  {new Date(activity.createdAt).toLocaleString("es-US")}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <p className="text-xs font-semibold text-[#001A5E] mb-2">CAMBIAR ESTADO</p>
                    <Select
                      value={caseItem.status}
                      onValueChange={(value) => handleUpdateStatus(caseItem.id, value)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="initial_consultation">Consulta Inicial</SelectItem>
                        <SelectItem value="documents_pending">Documentos Pendientes</SelectItem>
                        <SelectItem value="in_progress">En Proceso</SelectItem>
                        <SelectItem value="under_review">En Revisión</SelectItem>
                        <SelectItem value="completed">Completado</SelectItem>
                        <SelectItem value="closed">Cerrado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCaseId(caseItem.id);
                        setShowActivityDialog(true);
                      }}
                    >
                      Agregar Nota
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteCase(caseItem.id);
                      }}
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      {/* New Case Dialog */}
      <Dialog open={showNewCaseDialog} onOpenChange={setShowNewCaseDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Crear Nuevo Caso</DialogTitle>
            <DialogDescription>Registra un nuevo caso de cliente</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-[#001A5E]">Nombre del Cliente *</label>
              <Input
                value={newCaseData.clientName}
                onChange={(e) =>
                  setNewCaseData({ ...newCaseData, clientName: e.target.value })
                }
                placeholder="Juan Pérez"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-[#001A5E]">Email *</label>
              <Input
                type="email"
                value={newCaseData.clientEmail}
                onChange={(e) =>
                  setNewCaseData({ ...newCaseData, clientEmail: e.target.value })
                }
                placeholder="juan@example.com"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-[#001A5E]">Teléfono</label>
              <Input
                value={newCaseData.clientPhone}
                onChange={(e) =>
                  setNewCaseData({ ...newCaseData, clientPhone: e.target.value })
                }
                placeholder="+1 (555) 000-0000"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-[#001A5E]">Servicio *</label>
              <Input
                value={newCaseData.service}
                onChange={(e) =>
                  setNewCaseData({ ...newCaseData, service: e.target.value })
                }
                placeholder="Ej: Consultoría Legal"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-[#001A5E]">Descripción</label>
              <Textarea
                value={newCaseData.description}
                onChange={(e) =>
                  setNewCaseData({ ...newCaseData, description: e.target.value })
                }
                placeholder="Detalles del caso..."
                rows={3}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-[#001A5E]">Prioridad</label>
              <Select
                value={newCaseData.priority}
                onValueChange={(value) =>
                  setNewCaseData({ ...newCaseData, priority: value as any })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">🟢 Baja</SelectItem>
                  <SelectItem value="medium">🟡 Media</SelectItem>
                  <SelectItem value="high">🔴 Alta</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setShowNewCaseDialog(false)}>
                Cancelar
              </Button>
              <Button
                onClick={handleCreateCase}
                disabled={createCaseMutation.isPending}
              >
                {createCaseMutation.isPending ? "Creando..." : "Crear Caso"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Activity Dialog */}
      <Dialog open={showActivityDialog} onOpenChange={setShowActivityDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Agregar Actividad</DialogTitle>
            <DialogDescription>Registra una nota o actividad en el caso</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-[#001A5E]">Tipo de Actividad</label>
              <Select
                value={activityData.type}
                onValueChange={(value) =>
                  setActivityData({ ...activityData, type: value as any })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="note">📝 Nota</SelectItem>
                  <SelectItem value="document_request">📄 Solicitud de Documento</SelectItem>
                  <SelectItem value="follow_up">📞 Seguimiento</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-[#001A5E]">Contenido</label>
              <Textarea
                value={activityData.content}
                onChange={(e) =>
                  setActivityData({ ...activityData, content: e.target.value })
                }
                placeholder="Escribe la nota o actividad..."
                rows={4}
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setShowActivityDialog(false)}>
                Cancelar
              </Button>
              <Button
                onClick={handleAddActivity}
                disabled={addActivityMutation.isPending}
              >
                {addActivityMutation.isPending ? "Guardando..." : "Guardar"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
