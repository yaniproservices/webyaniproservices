/**
 * Search Data — Datos de búsqueda global
 * Contiene todos los servicios indexados para búsqueda inteligente
 */

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  url: string;
  category: string;
  keywords: string[];
}

export const searchData: SearchResult[] = [
  // Migratorio USCIS
  {
    id: "i-130",
    title: "Petición de Familiar (I-130)",
    description: "La usa un ciudadano o residente para solicitar a un familiar. Suele ser el primer paso en los casos por familia.",
    url: "/migratorio-uscis",
    category: "Migratorio USCIS",
    keywords: ["petición", "familiar", "i-130", "ciudadano", "residente"],
  },
  {
    id: "i-485",
    title: "Ajuste de Estatus (I-485)",
    description: "Para solicitar la residencia permanente (green card) sin tener que salir de Estados Unidos.",
    url: "/migratorio-uscis",
    category: "Migratorio USCIS",
    keywords: ["ajuste", "estatus", "i-485", "green card", "residencia permanente"],
  },
  {
    id: "i-765",
    title: "Permiso de Trabajo (I-765 EAD)",
    description: "Para pedir autorización de empleo mientras tu caso está en proceso.",
    url: "/migratorio-uscis",
    category: "Migratorio USCIS",
    keywords: ["permiso", "trabajo", "i-765", "ead", "autorización", "empleo"],
  },
  {
    id: "i-131",
    title: "Documento de Viaje (I-131 Advance Parole)",
    description: "Para solicitar permiso de viajar y regresar a EE. UU. mientras tienes un caso pendiente.",
    url: "/migratorio-uscis",
    category: "Migratorio USCIS",
    keywords: ["documento", "viaje", "i-131", "advance parole", "permiso", "viajar"],
  },
  {
    id: "i-90",
    title: "Renovación de Green Card (I-90)",
    description: "Para renovar o reemplazar tu tarjeta de residente vencida, perdida o dañada.",
    url: "/migratorio-uscis",
    category: "Migratorio USCIS",
    keywords: ["renovación", "green card", "i-90", "reemplazo", "tarjeta"],
  },
  {
    id: "n-400",
    title: "Ciudadanía (N-400)",
    description: "Para solicitar la ciudadanía estadounidense cuando cumples el tiempo y los requisitos como residente.",
    url: "/migratorio-uscis",
    category: "Migratorio USCIS",
    keywords: ["ciudadanía", "n-400", "naturalización", "estadounidense"],
  },
  {
    id: "i-751",
    title: "Remover Condiciones de Residencia (I-751)",
    description: "Para residentes condicionales por matrimonio que necesitan pasar a la residencia permanente.",
    url: "/migratorio-uscis",
    category: "Migratorio USCIS",
    keywords: ["remover", "condiciones", "i-751", "matrimonio", "residencia"],
  },
  {
    id: "i-864",
    title: "Declaración de Sostenimiento Económico (I-864)",
    description: "El patrocinador demuestra que cuenta con los medios para mantener al solicitante.",
    url: "/migratorio-uscis",
    category: "Migratorio USCIS",
    keywords: ["sostenimiento", "económico", "i-864", "patrocinador", "affidavit"],
  },
  {
    id: "i-129f",
    title: "Petición de Prometido(a) (I-129F K-1)",
    description: "Para que un ciudadano solicite a su prometido(a) extranjero(a).",
    url: "/migratorio-uscis",
    category: "Migratorio USCIS",
    keywords: ["prometido", "i-129f", "k-1", "visa", "matrimonio"],
  },
  {
    id: "i-589",
    title: "Asilo (I-589)",
    description: "Para solicitar asilo cuando temes regresar a tu país.",
    url: "/migratorio-uscis",
    category: "Migratorio USCIS",
    keywords: ["asilo", "i-589", "refugiado", "protección"],
  },
  {
    id: "i-601",
    title: "Perdón de Inadmisibilidad (I-601 Waiver)",
    description: "Para solicitar un perdón de ciertos motivos que impiden la admisión o la residencia.",
    url: "/migratorio-uscis",
    category: "Migratorio USCIS",
    keywords: ["perdón", "inadmisibilidad", "i-601", "waiver"],
  },
  {
    id: "i-601a",
    title: "Perdón Provisional por Presencia Ilegal (I-601A)",
    description: "Permite pedir el perdón por presencia ilegal estando dentro de EE. UU.",
    url: "/migratorio-uscis",
    category: "Migratorio USCIS",
    keywords: ["perdón", "presencia", "ilegal", "i-601a"],
  },

  // Extranjería España
  {
    id: "visa-estudios",
    title: "Visa de Estudios (España)",
    description: "Para venir a estudiar a España. Se presenta en el consulado español que te corresponde según tu lugar de residencia.",
    url: "/extranjeria-espana",
    category: "Extranjería España",
    keywords: ["visa", "estudios", "españa", "estudiante", "educación"],
  },
  {
    id: "visa-residencia-familiar",
    title: "Visa de Residencia Familiar (España)",
    description: "Para residir en España junto a tu familiar o reunirte con quien ya vive allí.",
    url: "/extranjeria-espana",
    category: "Extranjería España",
    keywords: ["visa", "residencia", "familiar", "españa", "reunificación"],
  },
  {
    id: "visa-residencia-origen",
    title: "Visa de Residencia para Hijos de Origen Español",
    description: "Para hijos de padre o madre español de origen que quieren tramitar su residencia en España.",
    url: "/extranjeria-espana",
    category: "Extranjería España",
    keywords: ["visa", "residencia", "origen", "español", "hijos"],
  },
  {
    id: "inscripcion-consular",
    title: "Inscripción Consular (España)",
    description: "Para inscribirte en el registro del consulado español y mantener tu situación en regla.",
    url: "/extranjeria-espana",
    category: "Extranjería España",
    keywords: ["inscripción", "consular", "españa", "registro"],
  },

  // Notary Public
  {
    id: "apostilla",
    title: "Apostilla",
    description: "Certificado de La Haya que valida la autenticidad de un documento público para uso internacional, reconocido en más de 180 países.",
    url: "/notary-public",
    category: "Notary Public",
    keywords: ["apostilla", "haya", "notario", "documento", "internacional"],
  },
  {
    id: "notarizacion",
    title: "Notarización de Documentos",
    description: "Certificamos la autenticidad de firmas y documentos ante testigos. Ideal para poderes, contratos, affidávits y más.",
    url: "/notary-public",
    category: "Notary Public",
    keywords: ["notarización", "notario", "firma", "documento", "poder"],
  },
  {
    id: "notary-public",
    title: "Notary Public",
    description: "Servicios profesionales de notarización y apostillas para dar validez legal internacional a tus documentos.",
    url: "/notary-public",
    category: "Notary Public",
    keywords: ["notario", "público", "notary", "apostilla", "notarización"],
  },

  // Consulado Cubano
  {
    id: "consulado-cubano",
    title: "Trámites Consulado Cubano",
    description: "Servicios y trámites relacionados con el Consulado Cubano en Washington.",
    url: "/consulado-cubano",
    category: "Consulado Cubano",
    keywords: ["consulado", "cubano", "cuba", "washington", "trámites"],
  },

  // Taxes
  {
    id: "taxes",
    title: "Servicios de Impuestos (Taxes)",
    description: "Asesoría y gestión de impuestos para residentes en el extranjero y negocios.",
    url: "/taxes",
    category: "Taxes",
    keywords: ["impuestos", "taxes", "irs", "declaración", "fiscal"],
  },

  // Mociones Pro Se
  {
    id: "mociones-pro-se",
    title: "Mociones Pro Se",
    description: "Preparación de mociones legales sin abogado para casos migratorios.",
    url: "/mociones-pro-se",
    category: "Mociones Pro Se",
    keywords: ["mociones", "pro se", "legal", "documento", "caso"],
  },

  // Blog Articles
  {
    id: "ajuste-estatus-i485-guia",
    title: "¿Qué es el Ajuste de Estatus (I-485) y cuándo puedes solicitarlo?",
    description: "Descubre qué es el Ajuste de Estatus (I-485), sus requisitos clave y cuándo es el momento adecuado para presentarlo.",
    url: "/blog/ajuste-estatus-i485-guia",
    category: "Blog",
    keywords: ["ajuste", "estatus", "i-485", "green card", "residencia", "permanente", "uscis"],
  },
  {
    id: "peticion-familiar-i130-guia",
    title: "Guía de Petición Familiar (I-130): ¿Qué relaciones califican?",
    description: "Entiende el Formulario I-130, Petición para Familiar Extranjero, y descubre qué relaciones familiares son elegibles para iniciar un proceso migratorio.",
    url: "/blog/peticion-familiar-i130-guia",
    category: "Blog",
    keywords: ["petición", "familiar", "i-130", "ciudadano", "residente", "uscis"],
  },
  {
    id: "permiso-trabajo-i765-ead",
    title: "Permiso de Trabajo (I-765/EAD): Cómo funciona y quién califica",
    description: "Descubre qué es el Formulario I-765, Solicitud de Autorización de Empleo (EAD), quiénes son elegibles y cómo puedes obtener un permiso para trabajar legalmente en EE. UU.",
    url: "/blog/permiso-trabajo-i765-ead",
    category: "Blog",
    keywords: ["permiso", "trabajo", "i-765", "ead", "autorización", "empleo", "uscis"],
  },
  {
    id: "advance-parole-i131-viajar",
    title: "Advance Parole (I-131): Viaja sin perder tu caso pendiente",
    description: "Aprende sobre el Documento de Viaje (Advance Parole), cómo te permite viajar fuera de EE. UU. mientras tu caso de Green Card está pendiente y quiénes son elegibles.",
    url: "/blog/advance-parole-i131-viajar",
    category: "Blog",
    keywords: ["advance", "parole", "i-131", "viaje", "documento", "uscis"],
  },
  {
    id: "naturalizacion-n400-ciudadania",
    title: "Naturalización (N-400): Pasos para convertirte en ciudadano estadounidense",
    description: "Explora el proceso de naturalización, los requisitos para solicitar la ciudadanía estadounidense con el Formulario N-400 y los beneficios de ser ciudadano.",
    url: "/blog/naturalizacion-n400-ciudadania",
    category: "Blog",
    keywords: ["naturalización", "n-400", "ciudadanía", "estadounidense", "uscis"],
  },
  {
    id: "renovacion-green-card-i90",
    title: "Renovación de Green Card (I-90): Cuándo y cómo hacerlo",
    description: "Conoce el proceso para renovar o reemplazar tu tarjeta de residente permanente (Green Card) utilizando el Formulario I-90.",
    url: "/blog/renovacion-green-card-i90",
    category: "Blog",
    keywords: ["renovación", "green card", "i-90", "reemplazo", "tarjeta", "residente", "uscis"],
  },
  {
    id: "visa-estudios-espana",
    title: "Visa de Estudios para España: Requisitos y proceso",
    description: "Guía completa sobre cómo solicitar una visa de estudios para España, los documentos necesarios y los pasos a seguir en el consulado.",
    url: "/blog/visa-estudios-espana",
    category: "Blog",
    keywords: ["visa", "estudios", "españa", "estudiante", "consulado", "extranjería"],
  },
  {
    id: "residencia-familiar-espana",
    title: "Residencia Familiar en España: Reuniendo a tu familia",
    description: "Información sobre cómo solicitar la residencia en España para tus familiares, los requisitos y el proceso de reagrupación familiar.",
    url: "/blog/residencia-familiar-espana",
    category: "Blog",
    keywords: ["residencia", "familiar", "españa", "reagrupación", "extranjería"],
  },
  {
    id: "pasaporte-cubano-renovacion",
    title: "Renovación de Pasaporte Cubano: Lo que necesitas saber",
    description: "Guía paso a paso para renovar tu pasaporte cubano, los documentos requeridos y los tiempos de procesamiento en el consulado.",
    url: "/blog/pasaporte-cubano-renovacion",
    category: "Blog",
    keywords: ["pasaporte", "cubano", "renovación", "consulado", "cuba"],
  },
  {
    id: "poderes-notariales-cuba",
    title: "Poderes Notariales para Cuba: Cómo prepararlos correctamente",
    description: "Aprende cómo preparar y legalizar poderes notariales para que sean válidos en Cuba, incluyendo el proceso de notarización y legalización consular.",
    url: "/blog/poderes-notariales-cuba",
    category: "Blog",
    keywords: ["poderes", "notariales", "cuba", "consulado", "legalización"],
  },
  {
    id: "pro-se-tramites-migratorios",
    title: "Pro Se: Representarte a ti mismo en trámites migratorios",
    description: "Entiende qué significa representarte a ti mismo (pro se) en trámites migratorios, sus ventajas, desventajas y cuándo es una opción viable para tu caso.",
    url: "/blog/pro-se-tramites-migratorios",
    category: "Blog",
    keywords: ["pro se", "representación", "trámites", "migratorios", "mociones"],
  },
  {
    id: "impuestos-negocios-llc",
    title: "Impuestos para Dueños de Negocio: LLC y Corporaciones",
    description: "Guía esencial sobre las obligaciones fiscales para dueños de negocios con estructuras como LLC y Corporaciones, y cómo optimizar tu declaración de impuestos.",
    url: "/blog/impuestos-negocios-llc",
    category: "Blog",
    keywords: ["impuestos", "negocios", "llc", "corporaciones", "taxes", "fiscal"],
  },
];

export function searchServices(query: string): SearchResult[] {
  if (!query.trim()) return [];

  const lowerQuery = query.toLowerCase();
  
  return searchData
    .filter((item) => {
      const titleMatch = item.title.toLowerCase().includes(lowerQuery);
      const descriptionMatch = item.description.toLowerCase().includes(lowerQuery);
      const keywordMatch = item.keywords.some((kw) =>
        kw.toLowerCase().includes(lowerQuery)
      );

      return titleMatch || descriptionMatch || keywordMatch;
    })
    .sort((a, b) => {
      // Priorizar coincidencias exactas en título
      const aExact = a.title.toLowerCase() === lowerQuery ? 1 : 0;
      const bExact = b.title.toLowerCase() === lowerQuery ? 1 : 0;
      if (aExact !== bExact) return bExact - aExact;

      // Luego por coincidencia al inicio del título
      const aStart = a.title.toLowerCase().startsWith(lowerQuery) ? 1 : 0;
      const bStart = b.title.toLowerCase().startsWith(lowerQuery) ? 1 : 0;
      return bStart - aStart;
    });
}
