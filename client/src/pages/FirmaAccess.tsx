import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { ArrowRight, KeyRound, LockKeyhole, MessageCircle, ShieldCheck } from "lucide-react";
import Layout from "@/components/Layout";
import { trpc } from "@/lib/trpc";

const WHATSAPP_URL = "https://wa.me/14323161650?text=Hola%20Yani%2C%20necesito%20ayuda%20con%20mi%20acceso%20para%20firmar%20documentos.";

// 👇 Aquí agregas cada PIN de 5 dígitos con su enlace directo de firma
  const DIRECT_LINKS: Record<string, string> = {
  "73915": "https://tramites.opapeleo.com/es/doc/1798594101360919820",
};

export default function FirmaAccess() {
  const [, navigate] = useLocation();
  const [accessCode, setAccessCode] = useState("");
  const [error, setError] = useState("");
  const resolveCode = trpc.signing.resolveCode.useMutation();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Acceso a firma de documentos | Yani Pro Services";
    const robots = document.querySelector('meta[name="robots"]');
    const previousRobots = robots?.getAttribute("content") || "index, follow";
    robots?.setAttribute("content", "noindex, nofollow");
    return () => {
      document.title = previousTitle;
      robots?.setAttribute("content", previousRobots);
    };
  }, []);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    const normalized = accessCode.trim().toUpperCase();

    // Si el PIN está en la lista de enlaces directos, redirige de inmediato
    if (DIRECT_LINKS[normalized]) {
      window.location.href = DIRECT_LINKS[normalized];
      return;
    }

    try {
      const result = await resolveCode.mutateAsync({ accessCode: normalized });
      sessionStorage.setItem(`firma-code:${result.token}`, normalized);
      navigate(`/firma/${result.token}`);
    } catch (mutationError) {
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
          <div className="mx-auto max-w-xl overflow-hidden rounded-3xl border border-[#001A5E]/10 bg-white shadow-[0_24px_70px_rgba(0,26,94,0.12)]">
            <div className="bg-[#001A5E] px-6 py-5 text-white md:px-10">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1BB4C] text-[#001A5E]">
                  <LockKeyhole size={22} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white/70">Yani Pro Services & Travel</p>
                  <h1 className="text-2xl font-bold text-white">Acceso a firma de documentos</h1>
                </div>
              </div>
            </div>

            <div className="p-6 md:p-10">
              <p className="mb-7 text-base leading-relaxed text-[#001A5E]/70">
                Introduzca el código privado que recibió para acceder a los documentos de su trámite.
              </p>

              <form onSubmit={submit} className="space-y-5">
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
                    aria-describedby={error ? "firma-code-error" : undefined}
                    className="w-full rounded-xl border border-[#001A5E]/15 bg-[#F8F6F1] px-4 py-3 text-center font-mono text-xl font-bold tracking-[0.25em] text-[#001A5E] outline-none transition focus:border-[#F1BB4C] focus:ring-4 focus:ring-[#F1BB4C]/15"
                    placeholder="12345"
                  />
                </label>

                {error && (
                  <div id="firma-code-error" role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-700">
                    {error}
                  </div>
                )}

                <button type="submit" disabled={resolveCode.isPending || accessCode.length !== 5} className="btn-primary w-full justify-center disabled:cursor-not-allowed disabled:opacity-60">
                  {resolveCode.isPending ? "Validando..." : "Continuar"}
                  {!resolveCode.isPending && <ArrowRight size={18} />}
                </button>
              </form>

              <div className="mt-7 flex items-start gap-3 rounded-xl bg-[#001A5E]/5 p-4 text-sm text-[#001A5E]/65">
                <ShieldCheck size={19} className="mt-0.5 shrink-0 text-[#001A5E]" />
                <p>El acceso es personal. No comparta el código ni el enlace que recibió.</p>
              </div>

              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#001A5E] underline decoration-[#F1BB4C] decoration-2 underline-offset-4">
                <MessageCircle size={17} /> Necesito ayuda
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}