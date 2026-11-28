import { useMemo, useState } from "react";
import { Check, Clock3, Copy, ExternalLink, KeyRound, Link2, Plus, RefreshCw, ShieldX } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

type GeneratedAccess = {
  token: string;
  accessCode: string;
  expiresAt: Date | string | null;
  accessWindowMinutes?: number | null;
};

function toLocalDateTimeInput(date: Date) {
  const offset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

export default function AdminSignatures() {
  const utils = trpc.useUtils();
  const { data: accesses = [], isLoading } = trpc.signing.admin.list.useQuery();
  const [destinationUrl, setDestinationUrl] = useState("");
  const [expiresAt, setExpiresAt] = useState(() => toLocalDateTimeInput(new Date(Date.now() + 3 * 24 * 60 * 60_000)));
  const [expiryMode, setExpiryMode] = useState<"fixed" | "firstOpen">("firstOpen");
  const [accessWindowMinutes, setAccessWindowMinutes] = useState(10);
  const [generated, setGenerated] = useState<GeneratedAccess | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [replacementUrl, setReplacementUrl] = useState("");
  const [expiryEditingId, setExpiryEditingId] = useState<string | null>(null);
  const [replacementExpiry, setReplacementExpiry] = useState("");

  const createAccess = trpc.signing.admin.create.useMutation({
    onSuccess: async data => {
      setGenerated(data);
      setDestinationUrl("");
      await utils.signing.admin.list.invalidate();
      toast.success("Acceso privado creado");
    },
    onError: error => toast.error(error.message),
  });

  const revokeAccess = trpc.signing.admin.revoke.useMutation({
    onSuccess: async () => {
      await utils.signing.admin.list.invalidate();
      toast.success("Acceso revocado");
    },
    onError: error => toast.error(error.message),
  });

  const regenerateAccess = trpc.signing.admin.regenerate.useMutation({
    onSuccess: async data => {
      const current = accesses.find(access => access.id === regenerateAccess.variables?.id);
      setGenerated({ ...data, expiresAt: current?.expiresAt || new Date() });
      await utils.signing.admin.list.invalidate();
      toast.success("Enlace y código regenerados");
    },
    onError: error => toast.error(error.message),
  });

  const replaceDestination = trpc.signing.admin.replaceDestination.useMutation({
    onSuccess: async () => {
      setEditingId(null);
      setReplacementUrl("");
      await utils.signing.admin.list.invalidate();
      toast.success("Destino reemplazado sin cambiar el enlace del cliente");
    },
    onError: error => toast.error(error.message),
  });

  const updateExpiry = trpc.signing.admin.updateExpiry.useMutation({
    onSuccess: async () => {
      setExpiryEditingId(null);
      setReplacementExpiry("");
      await utils.signing.admin.list.invalidate();
      toast.success("Vencimiento actualizado");
    },
    onError: error => toast.error(error.message),
  });

  const startOnFirstOpen = trpc.signing.admin.startOnFirstOpen.useMutation({
    onSuccess: async () => {
      await utils.signing.admin.list.invalidate();
      toast.success("El contador comenzará en la primera apertura");
    },
    onError: error => toast.error(error.message),
  });

  const describeExpiry = (access: { expiresAt: Date | string | null; accessWindowMinutes?: number | null; firstOpenedAt?: Date | string | null }) => {
    if (access.accessWindowMinutes && !access.firstOpenedAt) {
      return `Vence ${access.accessWindowMinutes} minutos después de la primera apertura.`;
    }
    if (access.expiresAt) {
      const date = new Date(access.expiresAt).toLocaleString("es-US", { dateStyle: "long", timeStyle: "short" });
      return `Vence el ${date}.`;
    }
    return "El vencimiento se activará al abrir el enlace.";
  };

  const messagePreview = useMemo(() => {
    if (!generated) return "";
    const privateUrl = `${window.location.origin}/firma/${generated.token}`;
    return `Firma de documentos de su trámite\n\nHemos preparado un acceso privado para que pueda continuar con la firma de sus documentos. Abra el siguiente enlace e introduzca su código si el sistema se lo solicita:\n\n${privateUrl}\n\nCódigo: ${generated.accessCode}\n\nEste acceso es personal y no debe compartirse. ${describeExpiry(generated)}`;
  }, [generated]);

  const buildClientMessage = (access: { token: string; accessCode: string; expiresAt: Date | string | null; accessWindowMinutes?: number | null; firstOpenedAt?: Date | string | null }) => {
    const privateUrl = `${window.location.origin}/firma/${access.token}`;
    return `Firma de documentos de su trámite\n\nHemos preparado un acceso privado para que pueda continuar con la firma de sus documentos. Abra el siguiente enlace e introduzca su código si el sistema se lo solicita:\n\n${privateUrl}\n\nCódigo: ${access.accessCode}\n\nEste acceso es personal y no debe compartirse. ${describeExpiry(access)}`;
  };

  const copyText = async (text: string, label: string) => {
    await navigator.clipboard.writeText(text);
    toast.success(`${label} copiado`);
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#F1BB4C]">Acceso privado</p>
        <h1 className="mt-2 text-3xl font-bold text-[#001A5E]">Firma de documentos</h1>
        <p className="mt-2 max-w-3xl text-[#001A5E]/60">
          Crea un acceso distinto para cada trámite. El enlace externo queda cifrado y solo se aceptan destinos seguros de <strong>tramites.opapeleo.com</strong>.
        </p>
      </div>

      <section className="rounded-2xl border border-[#001A5E]/10 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-[#001A5E]">Crear acceso</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-[1fr_250px]">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-[#001A5E]">Enlace individual del proveedor</span>
            <input
              value={destinationUrl}
              onChange={event => setDestinationUrl(event.target.value)}
              placeholder="https://tramites.opapeleo.com/..."
              className="w-full rounded-xl border border-[#001A5E]/15 px-4 py-3 text-sm outline-none focus:border-[#F1BB4C] focus:ring-4 focus:ring-[#F1BB4C]/15"
            />
          </label>
          <div>
            <span className="mb-2 block text-sm font-semibold text-[#001A5E]">Vencimiento</span>
            <select value={expiryMode} onChange={event => setExpiryMode(event.target.value as "fixed" | "firstOpen")} className="w-full rounded-xl border border-[#001A5E]/15 px-4 py-3 text-sm outline-none focus:border-[#F1BB4C]">
              <option value="firstOpen">Desde la primera apertura</option>
              <option value="fixed">Fecha y hora fija</option>
            </select>
            {expiryMode === "firstOpen" ? (
              <input type="number" min={1} max={1440} value={accessWindowMinutes} onChange={event => setAccessWindowMinutes(Number(event.target.value))} aria-label="Minutos disponibles desde la primera apertura" className="mt-2 w-full rounded-xl border border-[#001A5E]/15 px-4 py-3 text-sm outline-none focus:border-[#F1BB4C]" />
            ) : (
              <input type="datetime-local" value={expiresAt} onChange={event => setExpiresAt(event.target.value)} className="mt-2 w-full rounded-xl border border-[#001A5E]/15 px-4 py-3 text-sm outline-none focus:border-[#F1BB4C]" />
            )}
          </div>
        </div>
        <button
          onClick={() => createAccess.mutate(expiryMode === "firstOpen" ? { destinationUrl, accessWindowMinutes } : { destinationUrl, expiresAt: new Date(expiresAt).getTime() })}
          disabled={createAccess.isPending || !destinationUrl || (expiryMode === "fixed" ? !expiresAt : accessWindowMinutes < 1)}
          className="btn-primary mt-5 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Plus size={18} /> {createAccess.isPending ? "Creando..." : "Crear acceso privado"}
        </button>
      </section>

      {generated && (
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
          <div className="flex items-start gap-3">
            <Check className="mt-1 shrink-0 text-emerald-700" size={22} />
            <div className="min-w-0 flex-1">
              <h2 className="text-xl font-bold text-emerald-900">Acceso listo para enviar</h2>
              <p className="mt-1 text-sm text-emerald-800">Copia el mensaje completo. No envíes directamente el enlace del proveedor.</p>
              <pre className="mt-4 whitespace-pre-wrap break-words rounded-xl bg-white p-4 font-sans text-sm leading-relaxed text-[#001A5E] shadow-sm">{messagePreview}</pre>
              <button onClick={() => copyText(messagePreview, "Mensaje")} className="btn-primary mt-4">
                <Copy size={17} /> Copiar mensaje
              </button>
            </div>
          </div>
        </section>
      )}

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#001A5E]">Accesos creados</h2>
          <span className="text-sm text-[#001A5E]/50">{accesses.length} total</span>
        </div>

        {isLoading ? (
          <div className="rounded-2xl bg-white p-8 text-center text-[#001A5E]/50">Cargando accesos...</div>
        ) : accesses.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#001A5E]/15 bg-white p-10 text-center text-[#001A5E]/55">
            Todavía no hay accesos de firma.
          </div>
        ) : (
          <div className="space-y-4">
            {accesses.map(access => {
              const privateUrl = `${window.location.origin}/firma/${access.token}`;
              const statusLabel = access.status === "active" ? "Activo" : access.status === "expired" ? "Vencido" : "Revocado";
              return (
                <article key={access.id} className="rounded-2xl border border-[#001A5E]/10 bg-white p-5 shadow-sm md:p-6">
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`rounded-full px-3 py-1 text-xs font-bold ${access.status === "active" ? "bg-emerald-100 text-emerald-800" : access.status === "expired" ? "bg-amber-100 text-amber-800" : "bg-red-100 text-red-800"}`}>
                          {statusLabel}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-[#001A5E]/50">
                          <Clock3 size={13} /> {describeExpiry(access)}
                        </span>
                      </div>
                      <p className="mt-3 break-all font-mono text-xs text-[#001A5E]/65">{privateUrl}</p>
                      <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#001A5E]">
                        <KeyRound size={15} /> Código: <span className="font-mono tracking-widest">{access.accessCode}</span>
                      </p>
                      <p className="mt-2 truncate text-xs text-[#001A5E]/45" title={access.destinationUrl}>
                        Destino protegido: {access.destinationUrl}
                      </p>
                      <p className="mt-2 text-xs text-[#001A5E]/45">
                        {access.firstOpenedAt ? `Abierto por primera vez: ${new Date(access.firstOpenedAt).toLocaleString("es-US")}` : "Todavía no se ha abierto el portal externo"}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 lg:max-w-[390px] lg:justify-end">
                      <button onClick={() => copyText(privateUrl, "Enlace")} className="rounded-lg border border-[#001A5E]/15 px-3 py-2 text-xs font-semibold text-[#001A5E] hover:bg-[#001A5E]/5">
                        <Copy size={14} className="mr-1 inline" /> Enlace
                      </button>
                      <button onClick={() => copyText(buildClientMessage(access), "Mensaje")} className="rounded-lg border border-[#001A5E]/15 px-3 py-2 text-xs font-semibold text-[#001A5E] hover:bg-[#001A5E]/5">
                        <Copy size={14} className="mr-1 inline" /> Mensaje
                      </button>
                      <a href={privateUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-[#001A5E]/15 px-3 py-2 text-xs font-semibold text-[#001A5E] no-underline hover:bg-[#001A5E]/5">
                        <ExternalLink size={14} className="mr-1 inline" /> Abrir
                      </a>
                      <button
                        onClick={() => {
                          setEditingId(access.id);
                          setReplacementUrl(access.destinationUrl);
                        }}
                        className="rounded-lg border border-[#001A5E]/15 px-3 py-2 text-xs font-semibold text-[#001A5E] hover:bg-[#001A5E]/5"
                      >
                        <Link2 size={14} className="mr-1 inline" /> Reemplazar destino
                      </button>
                      <button
                        onClick={() => {
                          setExpiryEditingId(access.id);
                          setReplacementExpiry(toLocalDateTimeInput(access.expiresAt ? new Date(access.expiresAt) : new Date(Date.now() + 3 * 24 * 60 * 60_000)));
                        }}
                        className="rounded-lg border border-[#001A5E]/15 px-3 py-2 text-xs font-semibold text-[#001A5E] hover:bg-[#001A5E]/5"
                      >
                        <Clock3 size={14} className="mr-1 inline" /> Vencimiento
                      </button>
                      <button
                        onClick={() => startOnFirstOpen.mutate({ id: access.id, accessWindowMinutes: 10 })}
                        disabled={startOnFirstOpen.isPending}
                        className="rounded-lg border border-[#F1BB4C]/60 px-3 py-2 text-xs font-semibold text-[#001A5E] hover:bg-[#F1BB4C]/10"
                      >
                        <Clock3 size={14} className="mr-1 inline" /> 10 min al abrir
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm("Esto invalidará el enlace y código anteriores. ¿Continuar?")) {
                            regenerateAccess.mutate({ id: access.id });
                          }
                        }}
                        className="rounded-lg border border-[#001A5E]/15 px-3 py-2 text-xs font-semibold text-[#001A5E] hover:bg-[#001A5E]/5"
                      >
                        <RefreshCw size={14} className="mr-1 inline" /> Regenerar
                      </button>
                      {access.status === "active" && (
                        <button
                          onClick={() => {
                            if (window.confirm("¿Revocar inmediatamente este acceso?")) revokeAccess.mutate({ id: access.id });
                          }}
                          className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
                        >
                          <ShieldX size={14} className="mr-1 inline" /> Revocar
                        </button>
                      )}
                    </div>
                  </div>

                  {editingId === access.id && (
                    <div className="mt-5 flex flex-col gap-3 border-t border-[#001A5E]/10 pt-5 md:flex-row">
                      <input
                        value={replacementUrl}
                        onChange={event => setReplacementUrl(event.target.value)}
                        className="min-w-0 flex-1 rounded-xl border border-[#001A5E]/15 px-4 py-3 text-sm outline-none focus:border-[#F1BB4C]"
                      />
                      <button onClick={() => replaceDestination.mutate({ id: access.id, destinationUrl: replacementUrl })} className="btn-primary justify-center">
                        Guardar destino
                      </button>
                      <button onClick={() => setEditingId(null)} className="rounded-xl border border-[#001A5E]/15 px-4 py-3 text-sm font-semibold text-[#001A5E]">
                        Cancelar
                      </button>
                    </div>
                  )}

                  {expiryEditingId === access.id && (
                    <div className="mt-5 flex flex-col gap-3 border-t border-[#001A5E]/10 pt-5 md:flex-row">
                      <input
                        type="datetime-local"
                        value={replacementExpiry}
                        onChange={event => setReplacementExpiry(event.target.value)}
                        className="min-w-0 flex-1 rounded-xl border border-[#001A5E]/15 px-4 py-3 text-sm outline-none focus:border-[#F1BB4C]"
                      />
                      <button onClick={() => updateExpiry.mutate({ id: access.id, expiresAt: new Date(replacementExpiry).getTime() })} className="btn-primary justify-center">
                        Guardar vencimiento
                      </button>
                      <button onClick={() => setExpiryEditingId(null)} className="rounded-xl border border-[#001A5E]/15 px-4 py-3 text-sm font-semibold text-[#001A5E]">
                        Cancelar
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
