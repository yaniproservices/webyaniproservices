import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from "recharts";

export function AdminStatistics() {
  const { data: stats, isLoading, error } = trpc.statistics.dashboard.useQuery();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando estadísticas...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-red-50 border border-red-200 rounded-lg">
        <p className="text-red-800">Error al cargar estadísticas: {error.message}</p>
      </div>
    );
  }

  if (!stats) {
    return <div className="p-6 text-center text-gray-600">No hay datos disponibles</div>;
  }

  const inquiryStatusData = Object.entries(stats.inquiries.byStatus || {}).map(([status, count]) => ({
    name: status,
    value: count as number,
  }));

  const caseStatusData = Object.entries(stats.cases.byStatus || {}).map(([status, count]) => ({
    name: status,
    value: count as number,
  }));

  const casePriorityData = Object.entries(stats.cases.byPriority || {}).map(([priority, count]) => ({
    name: priority,
    value: count as number,
  }));

  const appointmentStatusData = Object.entries(stats.appointments.byStatus || {}).map(([status, count]) => ({
    name: status,
    value: count as number,
  }));

  const COLORS = ["#F1BB4C", "#001A5E", "#6B7280", "#10B981", "#EF4444", "#3B82F6"];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Dashboard de Estadísticas</h1>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total de Consultas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{stats.inquiries.total}</div>
            <p className="text-xs text-gray-500 mt-1">{stats.inquiries.recentCount} en últimos 30 días</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total de Citas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{stats.appointments.total}</div>
            <p className="text-xs text-gray-500 mt-1">{stats.appointments.upcomingCount} próximas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total de Casos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{stats.cases.total}</div>
            <p className="text-xs text-gray-500 mt-1">En seguimiento</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Tasa de Conversión</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{stats.conversion.conversionRate}%</div>
            <p className="text-xs text-gray-500 mt-1">{stats.conversion.inquiriesToCases} consultas convertidas</p>
          </CardContent>
        </Card>
      </div>

      {/* Resolution Time */}
      <Card>
        <CardHeader>
          <CardTitle>Tiempo Promedio de Resolución</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold text-primary">{stats.resolutionTime} días</div>
          <p className="text-sm text-gray-600 mt-2">Promedio de casos completados</p>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Inquiries Status */}
        <Card>
          <CardHeader>
            <CardTitle>Consultas por Estado</CardTitle>
          </CardHeader>
          <CardContent>
            {inquiryStatusData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={inquiryStatusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {inquiryStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-center text-gray-500">No hay datos disponibles</p>
            )}
          </CardContent>
        </Card>

        {/* Cases Status */}
        <Card>
          <CardHeader>
            <CardTitle>Casos por Estado</CardTitle>
          </CardHeader>
          <CardContent>
            {caseStatusData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={caseStatusData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#F1BB4C" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-center text-gray-500">No hay datos disponibles</p>
            )}
          </CardContent>
        </Card>

        {/* Cases Priority */}
        <Card>
          <CardHeader>
            <CardTitle>Casos por Prioridad</CardTitle>
          </CardHeader>
          <CardContent>
            {casePriorityData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={casePriorityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#001A5E" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-center text-gray-500">No hay datos disponibles</p>
            )}
          </CardContent>
        </Card>

        {/* Appointments Status */}
        <Card>
          <CardHeader>
            <CardTitle>Citas por Estado</CardTitle>
          </CardHeader>
          <CardContent>
            {appointmentStatusData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={appointmentStatusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {appointmentStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-center text-gray-500">No hay datos disponibles</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
