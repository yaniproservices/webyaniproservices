/**
 * Contacto Page — Yani Pro Services & Travel
 * Design: "Puente Dorado" — Warm, inviting contact form + methods
 */
import { useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import Layout from "@/components/Layout";
import { trpc } from "@/lib/trpc";

const contactMethods = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: "La forma más rápida de contactarme. Respondo en menos de 24 horas.",
    action: "Escríbeme ahora",
    href: "https://wa.me/14323161650?text=Hola%20Yanieris%20%F0%9F%91%8B%20Vi%20tu%20p%C3%A1gina%20web%20y%20quiero%20m%C3%A1s%20informaci%C3%B3n%20sobre%20tus%20servicios.",
  },
  {
    icon: Mail,
    title: "Correo electrónico",
    description: "Para consultas detalladas o envío de documentos.",
    action: "office@yaniproservices.com",
    href: "mailto:office@yaniproservices.com",
  },
  {
    icon: Phone,
    title: "Teléfono",
    description: "Si prefieres hablar directamente, llámame en horario de oficina.",
    action: "+1 (432) 316-1650",
    href: "tel:+14323161650",
  },
];

const serviceOptions = [
  "Migratorio USCIS",
  "Traducción Certificada ATA",
  "Notary Public & Apostillas",
  "Extranjería España",
  "Consulado Cubano",
  "Taxes",
  "Mociones Pro Se",
  "Otro",
];

export default function Contacto() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const submitMutation = trpc.contact.submit.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      toast.success("Consulta enviada correctamente");
    },
    onError: (error) => {
      toast.error(error.message || "Error al enviar la consulta. Intenta de nuevo.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitMutation.mutate({
      name: formData.name,
      email: formData.email,
      phone: formData.phone || undefined,
      service: formData.service || undefined,
      message: formData.message,
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="gold-line mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Hablemos de <span className="text-[#F1BB4C]">tu caso</span>
            </h1>
            <p className="text-lg text-[#001A5E]/70 max-w-xl mx-auto">
              La primera consulta es gratis. Cuéntame tu situación y te oriento sobre los pasos a seguir. Sin presión, sin compromiso — solo ayuda genuina.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="pb-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {contactMethods.map((method) => (
              <a
                key={method.title}
                href={method.href}
                target={method.href.startsWith("http") ? "_blank" : undefined}
                rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group block bg-white rounded-xl p-8 border border-[#001A5E]/5 hover:border-[#F1BB4C]/40 hover:shadow-lg hover:shadow-[#F1BB4C]/5 transition-all duration-300 text-center no-underline"
              >
                <div className="w-14 h-14 rounded-full bg-[#F1BB4C]/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#F1BB4C]/20 transition-colors">
                  <method.icon size={24} className="text-[#F1BB4C]" />
                </div>
                <h3 className="text-xl font-bold mb-2">{method.title}</h3>
                <p className="text-[#001A5E]/60 text-sm mb-4">{method.description}</p>
                <span className="text-[#F1BB4C] font-semibold text-sm font-[Source_Sans_3]">
                  {method.action}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold mb-3">Envía tu información</h2>
              <p className="text-[#001A5E]/60">
                Completa el formulario y te responderé en menos de 24 horas.
              </p>
            </div>

            {submitted ? (
              <div className="rounded-2xl overflow-hidden shadow-lg">
                {/* Top accent bar */}
                <div className="h-1.5 bg-gradient-to-r from-[#F1BB4C] via-[#E8A834] to-[#F1BB4C]" />
                <div className="bg-[#001A5E] text-white px-6 py-10 md:px-12 md:py-12 text-center">
                  {/* Animated check icon */}
                  <div className="w-20 h-20 rounded-full bg-[#F1BB4C]/15 border-2 border-[#F1BB4C]/40 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} className="text-[#F1BB4C]" />
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold mb-2">
                    ¡Información recibida, {formData.name}!
                  </h3>
                  <p className="text-[#F8F6F1]/70 text-base mb-1">
                    Tu consulta sobre <span className="text-[#F1BB4C] font-semibold">{formData.service || "servicios generales"}</span> fue enviada correctamente.
                  </p>
                  <p className="text-[#F8F6F1]/60 text-sm mb-8">
                    Te responderé a <span className="font-medium text-[#F8F6F1]/80">{formData.email}</span> en menos de 24 horas.
                  </p>

                  {/* Next steps */}
                  <div className="bg-white/5 border border-white/10 rounded-xl p-5 mb-8 text-left max-w-md mx-auto">
                    <p className="text-[#F1BB4C] text-xs font-bold uppercase tracking-wider mb-3">Próximos pasos</p>
                    <ul className="space-y-2 text-sm text-[#F8F6F1]/75">
                      <li className="flex items-start gap-2">
                        <span className="text-[#F1BB4C] mt-0.5">1.</span>
                        Revisaré tu mensaje y los detalles de tu caso.
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#F1BB4C] mt-0.5">2.</span>
                        Te contactaré por correo o WhatsApp para coordinar.
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#F1BB4C] mt-0.5">3.</span>
                        Evaluaremos tu situación y definiremos el mejor camino a seguir.
                      </li>
                    </ul>
                  </div>

                  {/* Quick actions */}
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href="https://wa.me/14323161650?text=Hola%20Yanieris%20%F0%9F%91%8B%20Acabo%20de%20enviar%20mi%20informaci%C3%B3n%20por%20el%20formulario%20web.%20Quedo%20pendiente%20de%20tu%20respuesta."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#F1BB4C] text-[#001A5E] px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#E8A834] transition-all duration-200 active:scale-[0.97]"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                      Confirmar por WhatsApp
                    </a>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: "", email: "", phone: "", service: "", message: "" });
                      }}
                      className="inline-flex items-center justify-center gap-2 border-2 border-[#F1BB4C]/40 text-[#F8F6F1] px-6 py-3 rounded-xl font-semibold text-sm hover:border-[#F1BB4C] hover:bg-[#F1BB4C]/10 transition-all duration-200 active:scale-[0.97]"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-[#001A5E] mb-2">
                      Nombre completo *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={200}
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-[#001A5E]/10 bg-[#F8F6F1] focus:border-[#F1BB4C] focus:ring-2 focus:ring-[#F1BB4C]/20 outline-none transition-all text-[#001A5E]"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-[#001A5E] mb-2">
                      Correo electrónico *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      maxLength={320}
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-[#001A5E]/10 bg-[#F8F6F1] focus:border-[#F1BB4C] focus:ring-2 focus:ring-[#F1BB4C]/20 outline-none transition-all text-[#001A5E]"
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-[#001A5E] mb-2">
                      Teléfono (opcional)
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      maxLength={30}
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-[#001A5E]/10 bg-[#F8F6F1] focus:border-[#F1BB4C] focus:ring-2 focus:ring-[#F1BB4C]/20 outline-none transition-all text-[#001A5E]"
                      placeholder="+1 (000) 000-0000"
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-semibold text-[#001A5E] mb-2">
                      Servicio de interés
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-[#001A5E]/10 bg-[#F8F6F1] focus:border-[#F1BB4C] focus:ring-2 focus:ring-[#F1BB4C]/20 outline-none transition-all text-[#001A5E]"
                    >
                      <option value="">Selecciona un servicio</option>
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-[#001A5E] mb-2">
                    Tu mensaje *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    minLength={10}
                    maxLength={5000}
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-[#001A5E]/10 bg-[#F8F6F1] focus:border-[#F1BB4C] focus:ring-2 focus:ring-[#F1BB4C]/20 outline-none transition-all text-[#001A5E] resize-none"
                    placeholder="Cuéntame brevemente tu situación y cómo puedo ayudarte..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitMutation.isPending}
                  className="btn-primary w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitMutation.isPending ? (
                    <>Enviando...</>
                  ) : (
                    <>
                      <Send size={18} />
                      Envíe información
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Calendly CTA */}
      <section className="section-padding bg-gradient-to-r from-[#001A5E]/5 to-[#F1BB4C]/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <span className="gold-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Reserva tu sesión pagada
            </h2>
            <p className="text-lg text-[#001A5E]/70">
              Reserva directamente en mi calendario de Google. Solo $50 por 30 minutos. Si contratas un servicio después, se descuenta del monto a pagar.
            </p>
          </div>
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
            <iframe
              src="https://calendly.com/conversaconyani/30min?hide_event_type_details=1&hide_gdpr_block=1"
              width="100%"
              height="700"
              frameBorder="0"
              title="Agendar cita con Yani"
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* Schedule & Info */}
      <section className="section-padding">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Schedule */}
            <div className="bg-[#F8F6F1] rounded-2xl p-8 md:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#001A5E]/5 flex items-center justify-center">
                  <Clock size={20} className="text-[#001A5E]" />
                </div>
                <h2 className="text-2xl font-bold">Horario de atención</h2>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-[#001A5E]/5">
                  <span className="text-[#001A5E]/70">Lunes a Viernes</span>
                  <span className="font-semibold text-[#001A5E]">9:00 AM – 6:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-[#001A5E]/5">
                  <span className="text-[#001A5E]/70">Sábados</span>
                  <span className="font-semibold text-[#001A5E]">10:00 AM – 2:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-[#001A5E]/70">Domingos</span>
                  <span className="text-[#001A5E]/50">Cerrado</span>
                </div>
              </div>
              <p className="text-sm text-[#001A5E]/50 mt-4">
                * Los mensajes de WhatsApp recibidos fuera de horario se responden al siguiente día hábil.
              </p>
            </div>

            {/* Location */}
            <div className="bg-[#F8F6F1] rounded-2xl p-8 md:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#001A5E]/5 flex items-center justify-center">
                  <MapPin size={20} className="text-[#001A5E]" />
                </div>
                <h2 className="text-2xl font-bold">Ubicación</h2>
              </div>
              <div className="space-y-4 text-[#001A5E]/70">
                <p>
                  Atiendo de forma remota a clientes en todo Estados Unidos y el exterior. No necesitas estar en mi ciudad para que te ayude.
                </p>
                <p>
                  Todas las sesiones se realizan por videollamada, teléfono o WhatsApp, según tu preferencia.
                </p>
                <p className="font-medium text-[#001A5E]">
                  Donde quiera que estés, puedo ayudarte.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-[#001A5E] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-[#F1BB4C]" />
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#F1BB4C]/5 rounded-full blur-3xl" />

        <div className="container text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold !text-[#F8F6F1] mb-4">
            El primer paso es el más importante
          </h2>
          <p className="text-[#F8F6F1]/80 text-lg max-w-xl mx-auto mb-8 font-[Source_Sans_3]">
            No dejes para mañana lo que puedes resolver hoy. Escríbeme y empecemos a trabajar en tu caso.
          </p>
          <a
            href="https://wa.me/14323161650?text=Hola%20Yanieris%20%F0%9F%91%8B%20Vi%20tu%20p%C3%A1gina%20web%20y%20quiero%20m%C3%A1s%20informaci%C3%B3n%20sobre%20tus%20servicios."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary no-underline inline-flex"
          >
            <MessageCircle size={18} />
            Primer contacto sin costo
          </a>
        </div>
      </section>
    </Layout>
  );
}
