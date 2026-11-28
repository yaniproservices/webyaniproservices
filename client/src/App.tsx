import { lazy, Suspense, useEffect } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import BackButton from "./components/BackButton";

const MigratorioUSCIS = lazy(() => import("./pages/MigratorioUSCIS"));
const ExtranjeriaEspana = lazy(() => import("./pages/ExtranjeriaEspana"));
const ConsuladoCubano = lazy(() => import("./pages/ConsuladoCubano"));
const SobreMi = lazy(() => import("./pages/SobreMi"));
const Contacto = lazy(() => import("./pages/Contacto"));
const Taxes = lazy(() => import("./pages/Taxes"));
const MocionesProSe = lazy(() => import("./pages/MocionesProSe"));
const AgendarCita = lazy(() => import("./pages/AgendarCita"));
const AdminLayout = lazy(() => import("./pages/admin/AdminLayout"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const AdminInquiries = lazy(() => import("./pages/admin/AdminInquiries"));
const AdminAppointments = lazy(() => import("./pages/admin/AdminAppointments"));
const AdminCases = lazy(() => import("./pages/admin/AdminCases"));
const AdminStatistics = lazy(() => import("./pages/admin/AdminStatistics").then((module) => ({ default: module.AdminStatistics })));
const Testimonios = lazy(() => import("./pages/Testimonios"));
const AdminReviews = lazy(() => import("./pages/admin/AdminReviews"));
const ConsultaPagada = lazy(() => import("./pages/ConsultaPagada"));
const ConsultaConfirmada = lazy(() => import("./pages/ConsultaConfirmada"));
const AdminSchedules = lazy(() => import("./pages/admin/AdminSchedules").then((module) => ({ default: module.AdminSchedules })));
const AdminBlockedDates = lazy(() => import("./pages/admin/AdminBlockedDates").then((module) => ({ default: module.AdminBlockedDates })));
const FAQ = lazy(() => import("./pages/FAQ"));
const Servicios = lazy(() => import("./pages/Servicios"));
const NotaryPublic = lazy(() => import("./pages/NotaryPublic"));
const TraduccionCertificada = lazy(() => import("./pages/TraduccionCertificada"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Privacy = lazy(() => import("./pages/Privacy"));
const TerminosUso = lazy(() => import("./pages/TerminosUso"));
const FirmaAccess = lazy(() => import("./pages/FirmaAccess"));
const FirmaPrivate = lazy(() => import("./pages/FirmaPrivate"));
const AdminSignatures = lazy(() => import("./pages/admin/AdminSignatures"));

function RouteLoader() {
  return (
    <div className="min-h-[45vh] flex items-center justify-center bg-[#F8F6F1]" role="status" aria-live="polite">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#001A5E]/20 border-t-[#F1BB4C]" />
      <span className="sr-only">Cargando página</span>
    </div>
  );
}

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<RouteLoader />}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/servicios-migratorios" component={MigratorioUSCIS} />
          <Route path="/migratorio-uscis" component={MigratorioUSCIS} />
          <Route path="/extranjeria-espana" component={ExtranjeriaEspana} />
          <Route path="/consulado-cubano" component={ConsuladoCubano} />
          <Route path="/sobre-mi" component={SobreMi} />
          <Route path="/taxes" component={Taxes} />
          <Route path="/mociones-pro-se" component={MocionesProSe} />
          <Route path="/contacto" component={Contacto} />
          <Route path="/agendar-cita" component={AgendarCita} />
          <Route path="/consulta-pagada" component={ConsultaPagada} />
          <Route path="/consulta-confirmada" component={ConsultaConfirmada} />
          <Route path="/testimonios" component={Testimonios} />
          <Route path="/faq" component={FAQ} />
          <Route path="/servicios" component={Servicios} />
          <Route path="/notary-public" component={NotaryPublic} />
          <Route path="/traduccion-certificada" component={TraduccionCertificada} />
          <Route path="/blog" component={Blog} />
          <Route path="/blog/:id" component={BlogPost} />
          <Route path="/privacidad" component={Privacy} />
          <Route path="/terminos-de-uso" component={TerminosUso} />
          <Route path="/firma/:token" component={FirmaPrivate} />
          <Route path="/firma" component={FirmaAccess} />
          <Route path="/admin"><AdminLayout><AdminDashboard /></AdminLayout></Route>
          <Route path="/admin/consultas"><AdminLayout><AdminInquiries /></AdminLayout></Route>
          <Route path="/admin/citas"><AdminLayout><AdminAppointments /></AdminLayout></Route>
          <Route path="/admin/seguimiento"><AdminLayout><AdminCases /></AdminLayout></Route>
          <Route path="/admin/estadisticas"><AdminLayout><AdminStatistics /></AdminLayout></Route>
          <Route path="/admin/resenas"><AdminLayout><AdminReviews /></AdminLayout></Route>
          <Route path="/admin/horarios"><AdminLayout><AdminSchedules /></AdminLayout></Route>
          <Route path="/admin/dias-bloqueados"><AdminLayout><AdminBlockedDates /></AdminLayout></Route>
          <Route path="/admin/firmas"><AdminLayout><AdminSignatures /></AdminLayout></Route>
          <Route path="/404" component={NotFound} />
          <Route component={NotFound} />
        </Switch>
      </Suspense>
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <BackButton />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
