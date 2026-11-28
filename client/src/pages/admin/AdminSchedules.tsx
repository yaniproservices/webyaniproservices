import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

const DAYS_OF_WEEK = [
  { value: 0, label: "Domingo" },
  { value: 1, label: "Lunes" },
  { value: 2, label: "Martes" },
  { value: 3, label: "Miércoles" },
  { value: 4, label: "Jueves" },
  { value: 5, label: "Viernes" },
  { value: 6, label: "Sábado" },
];

export function AdminSchedules() {
  const [newSchedule, setNewSchedule] = useState({
    dayOfWeek: 1,
    startTime: "09:00",
    endTime: "17:00",
    isActive: true,
  });

  const { data: schedules, isLoading, refetch } = trpc.schedules.getOperatingHours.useQuery();
  const createSchedule = trpc.schedules.createOperatingHours.useMutation({
    onSuccess: () => {
      toast.success("Horario creado exitosamente");
      setNewSchedule({ dayOfWeek: 1, startTime: "09:00", endTime: "17:00", isActive: true });
      refetch();
    },
    onError: (error) => {
      toast.error(`Error: ${error.message}`);
    },
  });

  const updateSchedule = trpc.schedules.updateOperatingHours.useMutation({
    onSuccess: () => {
      toast.success("Horario actualizado");
      refetch();
    },
    onError: (error) => {
      toast.error(`Error: ${error.message}`);
    },
  });

  const deleteSchedule = trpc.schedules.deleteOperatingHours.useMutation({
    onSuccess: () => {
      toast.success("Horario eliminado");
      refetch();
    },
    onError: (error) => {
      toast.error(`Error: ${error.message}`);
    },
  });

  const handleAddSchedule = () => {
    if (newSchedule.startTime >= newSchedule.endTime) {
      toast.error("La hora de inicio debe ser anterior a la hora de fin");
      return;
    }

    createSchedule.mutate(newSchedule);
  };

  const getDayLabel = (dayOfWeek: number) => {
    return DAYS_OF_WEEK.find((d) => d.value === dayOfWeek)?.label || "Desconocido";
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
        <h2 className="text-2xl font-bold">Configurar Horarios de Atención</h2>
        <p className="text-gray-600 mt-2">Define tus horarios de atención para cada día de la semana</p>
      </div>

      {/* Agregar nuevo horario */}
      <Card>
        <CardHeader>
          <CardTitle>Agregar Nuevo Horario</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label>Día de la Semana</Label>
              <select
                value={newSchedule.dayOfWeek}
                onChange={(e) => setNewSchedule({ ...newSchedule, dayOfWeek: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              >
                {DAYS_OF_WEEK.map((day) => (
                  <option key={day.value} value={day.value}>
                    {day.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <Label>Hora de Inicio</Label>
              <Input
                type="time"
                value={newSchedule.startTime}
                onChange={(e) => setNewSchedule({ ...newSchedule, startTime: e.target.value })}
              />
            </div>

            <div>
              <Label>Hora de Fin</Label>
              <Input
                type="time"
                value={newSchedule.endTime}
                onChange={(e) => setNewSchedule({ ...newSchedule, endTime: e.target.value })}
              />
            </div>

            <div className="flex items-end">
              <Button
                onClick={handleAddSchedule}
                disabled={createSchedule.isPending}
                className="w-full"
              >
                {createSchedule.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Guardando...
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-2" />
                    Agregar
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lista de horarios */}
      <Card>
        <CardHeader>
          <CardTitle>Horarios Configurados</CardTitle>
        </CardHeader>
        <CardContent>
          {schedules && schedules.length > 0 ? (
            <div className="space-y-3">
              {schedules.map((schedule) => (
                <div
                  key={schedule.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                >
                  <div className="flex-1">
                    <p className="font-medium">{getDayLabel(schedule.dayOfWeek)}</p>
                    <p className="text-sm text-gray-600">
                      {schedule.startTime} - {schedule.endTime}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={schedule.isActive}
                        onCheckedChange={(checked) => {
                          updateSchedule.mutate({
                            id: schedule.id,
                            isActive: checked,
                          });
                        }}
                      />
                      <span className="text-sm">{schedule.isActive ? "Activo" : "Inactivo"}</span>
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteSchedule.mutate({ id: schedule.id })}
                      disabled={deleteSchedule.isPending}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No hay horarios configurados</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
