import { useEffect, useMemo, useState } from "react";
import { useRoute } from "wouter";
import { ExternalLink, KeyRound, LockKeyhole, MessageCircle, ShieldCheck } from "lucide-react";
import Layout from "@/components/Layout";
import { trpc } from "@/lib/trpc";

const WHATSAPP_URL = "https://wa.me/14323161650?text=Hola%20Yani%2C%20necesito%20ayuda%20con%20mi%20acceso%20para%20firmar%20documentos.";

export default function FirmaPrivate() {
  const [, params] = useRoute("/firma/:token");
  const token = params?.token || "";
  const storageKey = useMemo(() => `firma-code:${token}`, [token]);
  const [accessCode, setAccessCode] = useState(() => sessionStorage.getItem(storageKey) || "");
  const [redirectPath, setRedirectPath] = useState("");
  const [error, setError] = useState("");
  const [expiresAt, setExpiresAt] = useState<Date | null>(null);
  const [secondsRemaining, setSecondsRemaining] = useState<number | null>(null);
  const openAccess = trpc.signing.open.useMutation();
  const prepareRedirect = trpc.signing.prepareRedirect.useMutation();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Firma de documentos de su trámite | Yani Pro Services";
    const robots = document.querySelector('meta[name="robots"]');
    const previousRobots = robots?.getAttribute("content") || "index, follow";
    robots?.setAttribute("content", "noindex, nofollow");
    return () => {
      document.title = previousTitle;
      robots?.setAttribute("content", previousRobots);
    };
  }, []);

  useEffect(() => {
    if (token.length !== 43) {
      setError("No pudimos validar este acceso. Revise el enlace recibido o comuníquese con nosotros.");
      return;
    }
    void openAccess.mutateAsync({ token })
      .then(result => setExpiresAt(result.expiresAt ? new Date(result.expiresAt) : null))
      .catch(mutationError => {
        sessionStorage.removeItem(storageKey);
        setError(mutationError instanceof Error ? mutationError.message : "No pudimos validar este acceso.");
      });
  }, [token, storageKey]);

  useEffect(() => {
    if (!expiresAt) return;
    const update = () => setSecondsRemaining(Math.max(0, Math.ceil((expiresAt.getTime() - Date.now()) / 1_000)));
    update();
    const timer = window.setInterval(update, 1_000);
    return () => window.clearInterval(timer);
  }, [expiresAt]);

  const validate = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setRedirectPath("");
    const normalized = accessCode.trim().toUpperCase();
    try {
      const result = await prepareRedirect.mutateAsync({ token, accessCode: normalized });
      sessionStorage.setItem(storageKey, normalized);
      setRedirectPath(result.redirectPath);
    } catch (mutationError) {
      sessionStorage.removeItem(storageKey);
      setError(
        mutationError instanceof Error
          ? mutationError.message
          : "No pudimos validar este acceso. Revise el código recibido o comuníquese con nosotros.",
      );
    }
  };

  return (
    <Layout>
      <section className="section-padding min-h-[72vh] flex items-center">
        <div className="container">
          <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-[#001A5E]/10 bg-white shadow-[0_24px_70px_rgba(0,26,94,0.12)]">
            <div className="bg-[#001A5E] px-6 py-6 text-white md:px-10">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1BB4C] text-[#001A5E]">
                  <LockKeyhole size={22} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white/70">Acceso privado de Yani Pro Services</p>
                  <h1 className="text-2xl font-bold text-white">Firma de documentos de su trámite</h1>
                </div>
              </div>
            </div>

            <div className="p-6 md:p-10">
              <p className="text-base leading-relaxed text-[#001A5E]/70">
                Para continuar, revise las instrucciones y valide el código privado asignado a su trámite.
              </p>

              {secondsRemaining !== null && (
                <div className="mt-5 rounded-xl border border-[#001A5E]/10 bg-[#001A5E]/5 p-4 text-sm font-semibold text-[#001A5E]">
                  Tiempo disponible: {Math.floor(secondsRemaining / 60)}:{String(secondsRemaining % 60).padStart(2, "0")}
                </div>
              )}

              <div className="my-6 rounded-xl border border-[#F1BB4C]/40 bg-[#F1BB4C]/10 p-5">
                <p className="font-semibold text-[#001A5E]">Antes de continuar</p>
                <p className="mt-1 text-sm leading-relaxed text-[#001A5E]/70">
                  Al abrir el formulario saldrá temporalmente de este sitio. El portal externo procesa la firma y mostrará su propia identidad y contenido. No comparta este acceso con otras personas.
                </p>
              </div>

              {!redirectPath ? (
                <form onSubmit={validate} className="space-y-5">
                  <label className="block">
                    <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#001A5E]">
                      <KeyRound size={16} /> Código de acceso
                    </span>
                    <input
                      value={accessCode}
                      onChange={event => setAccessCode(event.target.value.replace(/\D/g, "").slice(0, 5))}
                      autoComplete="one-time-code"
                      inputMode="numeric"
                      minLength={5}
                      maxLength={5}
                      required
                      className="w-full rounded-xl border border-[#001A5E]/15 bg-[#F8F6F1] px-4 py-3 text-center font-mono text-xl font-bold tracking-[0.25em] text-[#001A5E] outline-none transition focus:border-[#F1BB4C] focus:ring-4 focus:ring-[#F1BB4C]/15"
                      placeholder="12345"
                    />
                  </label>

                  {error && (
                    <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-700">
                      {error}
                    </div>
                  )}

                  <button type="submit" disabled={openAccess.isPending || Boolean(error) || secondsRemaining === 0 || prepareRedirect.isPending || accessCode.length !== 5 || token.length !== 43} className="btn-primary w-full justify-center disabled:cursor-not-allowed disabled:opacity-60">
                    {openAccess.isPending ? "Activando acceso..." : prepareRedirect.isPending ? "Validando acceso..." : "Validar acceso"}
                    {!prepareRedirect.isPending && <ShieldCheck size={18} />}
                  </button>
                </form>
              ) : (
                <div className="space-y-4">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                    Acceso validado. El botón abrirá el portal externo asignado a este trámite en una pestaña nueva.
                  </div>
                  <a href={redirectPath} target="_blank" rel="noopener noreferrer" className="btn-primary w-full justify-center no-underline">
                    Abrir formulario de firma <ExternalLink size={18} />
                  </a>
                  <p className="text-center text-xs leading-relaxed text-[#001A5E]/50">
                    Esta página no confirma que la firma haya sido completada. Puede regresar aquí si necesita consultar las instrucciones.
                  </p>
                </div>
              )}

              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#001A5E] underline decoration-[#F1BB4C] decoration-2 underline-offset-4">
                <MessageCircle size={17} /> Necesito ayuda
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
