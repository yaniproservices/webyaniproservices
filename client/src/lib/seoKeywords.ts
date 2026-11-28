/**
 * SEO Keywords por página
 * Palabras clave optimizadas para cada página del sitio
 */

export const seoKeywords = {
  home: "inmigración, trámites migratorios, preparador de formularios, USCIS, extranjería, consulado, taxes, notary public, apostillas",
  
  servicios: "servicios migratorios, preparación de formularios, trámites USCIS, extranjería España, consulado cubano, taxes, notary public, apostillas",
  
  migratorioUSCIS: "USCIS, inmigración Estados Unidos, formularios migratorios, green card, ciudadanía, permisos de trabajo, peticiones familiares, I-130, I-485, I-765, N-400, I-90",
  
  extranjeriaEspana: "extranjería España, visados España, residencia España, visado familiar, visado de estudios, NIE, autorización de residencia, trámites consulares",
  
  consuladoCubano: "consulado cubano, pasaporte cubano, documentos cubanos, carnet de identidad cubano, certificados cubanos, trámites consulares cubanos",
  
  taxes: "impuestos, declaración de impuestos, taxes, ITIN, formulario 1040, reembolsos, impuestos atrasados, preparación de taxes",
  
  mocionesProSe: "mociones pro se, mociones judiciales, corte de inmigración EOIR, preparación de documentos pro se, procedimientos migratorios",
  
  notaryPublic: "notary public, apostillas, notarización, documentos notariados, apostilla de La Haya, certificación de documentos, legalización de documentos",
  
  testimonios: "testimonios clientes, opiniones, reseñas, casos exitosos, satisfacción clientes, calificaciones",
  
  faq: "preguntas frecuentes, FAQ, dudas comunes, información sobre servicios, preguntas sobre inmigración, preguntas sobre taxes",
  
  sobreMi: "sobre Yani, quién es Yani, experiencia, profesional, preparador de formularios, servicios profesionales",
  
  contacto: "contacto, formulario de contacto, comunicarse, enviar mensaje, información de contacto, teléfono, email",
  
  agendarCita: "agendar cita, reservar cita, cita gratis, consulta inicial, primer contacto, reserva de cita",
  
  consultaPagada: "consulta pagada, sesión pagada, asesoría pagada, consulta profesional, sesión de consulta",
};

export function getKeywordsForPage(pageName: keyof typeof seoKeywords): string {
  return seoKeywords[pageName] || seoKeywords.home;
}
