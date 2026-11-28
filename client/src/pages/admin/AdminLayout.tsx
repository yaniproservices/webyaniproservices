import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { useLocation, Link } from "wouter";
import { LayoutDashboard, MessageSquare, Calendar, ArrowLeft, LogOut, Menu, X, FileText, BarChart3, Star, Clock, Settings, PenTool } from "lucide-react";
import { useState } from "react";
const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/admin" },
  { icon: MessageSquare, label: "Consultas", path: "/admin/consultas" },
  { icon: Calendar, label: "Citas", path: "/admin/citas" },
  { icon: FileText, label: "Seguimiento", path: "/admin/seguimiento" },
  { icon: BarChart3, label: "Estadísticas", path: "/admin/estadisticas" },
  { icon: Star, label: "Reseñas", path: "/admin/resenas" },
  { icon: Clock, label: "Horarios", path: "/admin/horarios" },
  { icon: Settings, label: "Días Bloqueados", path: "/admin/dias-bloqueados" },
  { icon: PenTool, label: "Firma de documentos", path: "/admin/firmas" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, loading, logout } = useAuth();
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F6F1] flex items-center justify-center">
        <div className="animate-pulse text-[#001A5E]/50">Cargando...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F8F6F1] flex items-center justify-center">
        <div className="bg-white rounded-2xl p-8 max-w-sm w-full text-center shadow-lg">
          <h1 className="text-2xl font-bold text-[#001A5E] mb-3">Acceso restringido</h1>
          <p className="text-[#001A5E]/60 mb-6">Necesitas iniciar sesión para acceder al panel de administración.</p>
          <a href={getLoginUrl()} className="btn-primary no-underline inline-flex">
            Iniciar sesión
          </a>
        </div>
      </div>
    );
  }

  if (user.role !== "admin") {
    return (
      <div className="min-h-screen bg-[#F8F6F1] flex items-center justify-center">
        <div className="bg-white rounded-2xl p-8 max-w-sm w-full text-center shadow-lg">
          <h1 className="text-2xl font-bold text-[#001A5E] mb-3">Sin permisos</h1>
          <p className="text-[#001A5E]/60 mb-6">No tienes permisos de administrador para acceder a esta sección.</p>
          <Link href="/" className="btn-primary no-underline inline-flex">
            <ArrowLeft size={16} />
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F6F1] flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-64 bg-[#001A5E] flex-col fixed h-full z-30">
        <div className="p-6 border-b border-white/10">
          <Link href="/" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors no-underline text-sm">
            <ArrowLeft size={14} />
            Volver al sitio
          </Link>
          <h2 className="text-white font-bold text-lg mt-3">Yani Admin</h2>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => {
            const isActive = location === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all no-underline ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-2 mb-3">
            <div className="w-8 h-8 rounded-full bg-[#F1BB4C] flex items-center justify-center text-[#001A5E] font-bold text-sm">
              {user.name?.charAt(0).toUpperCase() || "A"}
            </div>
            <div className="text-sm">
              <p className="text-white font-medium truncate">{user.name || "Admin"}</p>
              <p className="text-white/50 text-xs truncate">{user.email}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 text-white/50 hover:text-white text-sm px-2 transition-colors"
          >
            <LogOut size={14} />
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-[#001A5E] z-40 h-14 flex items-center justify-between px-4">
        <h2 className="text-white font-bold">Yani Admin</h2>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="text-white p-2"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-30 bg-black/50" onClick={() => setMobileMenuOpen(false)}>
          <div className="bg-[#001A5E] w-64 h-full pt-14 p-4" onClick={(e) => e.stopPropagation()}>
            <nav className="space-y-1 mt-4">
              {menuItems.map((item) => {
                const isActive = location === item.path;
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all no-underline ${
                      isActive
                        ? "bg-white/10 text-white"
                        : "text-white/60 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <item.icon size={18} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-8 pt-4 border-t border-white/10">
              <Link href="/" className="flex items-center gap-2 text-white/60 hover:text-white text-sm no-underline">
                <ArrowLeft size={14} />
                Volver al sitio
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 pt-14 lg:pt-0">
        <div className="p-6 lg:p-8 max-w-6xl">
          {children}
        </div>
      </main>
    </div>
  );
}
