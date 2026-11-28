import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Plus, Trash2, Calendar } from "lucide-react";
import { toast } from "sonner";

export function AdminBlockedDates() {
  const [newBlockedDate, setNewBlockedDate] = useState({
    date: new Date().toISOString().split("T")[0],
    reason: "",
  });

  const { data: blockedDates, isLoading, refetch } = trpc.schedules.getBlockedDates.useQuery();
  const createBlockedDate = trpc.schedules.createBlockedDate.useMutation({
    onSuccess: () => {
      toast.success("Día bloqueado exitosamente");
      setNewBlockedDate({
        date: new Date().toISOString().split("T")[0],
        reason: "",
      });
      refetch();
    },
    onError: (error) => {
      toast.error(`Error: ${error.message}`);
    },
  });

  const deleteBlockedDate = trpc.schedules.deleteBlockedDate.useMutation({
    onSuccess: () => {
      toast.success("Día desbloqueado");
      refetch();
    },
    onError: (error) => {
      toast.error(`Error: ${error.message}`);
    },
  });

  const handleAddBlockedDate = () => {
    if (!newBlockedDate.date || !newBlockedDate.reason.trim()) {
      toast.error("Por favor completa todos los campos");
      return;
    }

    createBlockedDate.mutate(newBlockedDate);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + "T00:00:00");
    return date.toLocaleDateString("es-ES", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Bloquear Días Festivos</h2>
        <p className="text-gray-600 mt-2">Bloquea fechas específicas para que no se puedan agendar citas</p>
      </div>

      {/* Agregar nuevo día bloqueado */}
      <Card>
        <CardHeader>
          <CardTitle>Agregar Día Bloqueado</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label>Fecha</Label>
              <Input
                type="date"
                value={newBlockedDate.date}
                onChange={(e) => setNewBlockedDate({ ...newBlockedDate, date: e.target.value })}
              />
            </div>

            <div>
              <Label>Razón (ej: Día Festivo, Vacaciones)</Label>
              <Input
                type="text"
                placeholder="Razón del bloqueo"
                value={newBlockedDate.reason}
                onChange={(e) => setNewBlockedDate({ ...newBlockedDate, reason: e.target.value })}
                maxLength={200}
              />
            </div>

            <div className="flex items-end">
              <Button
                onClick={handleAddBlockedDate}
                disabled={createBlockedDate.isPending}
                className="w-full"
              >
                {createBlockedDate.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Guardando...
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-2" />
                    Bloquear
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lista de días bloqueados */}
      <Card>
        <CardHeader>
          <CardTitle>Días Bloqueados</CardTitle>
        </CardHeader>
        <CardContent>
          {blockedDates && blockedDates.length > 0 ? (
            <div className="space-y-3">
              {blockedDates.map((blockedDate) => (
                <div
                  key={blockedDate.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                >
                  <div className="flex items-start gap-3 flex-1">
                    <Calendar className="h-5 w-5 text-blue-500 mt-1" />
                    <div>
                      <p className="font-medium capitalize">{formatDate(blockedDate.date)}</p>
                      <p className="text-sm text-gray-600">{blockedDate.reason}</p>
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteBlockedDate.mutate({ id: blockedDate.id })}
                    disabled={deleteBlockedDate.isPending}
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No hay días bloqueados</p>
          )}
        </CardContent>
      </Card>

      {/* Información útil */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-900">Consejos</CardTitle>
        </CardHeader>
        <CardContent className="text-blue-800 space-y-2">
          <p>• Bloquea días festivos nacionales para que los clientes no intenten agendar</p>
          <p>• Usa esto también para bloquear tus períodos de vacaciones</p>
          <p>• Los clientes no podrán agendar consultas en estos días</p>
        </CardContent>
      </Card>
    </div>
  );
}
