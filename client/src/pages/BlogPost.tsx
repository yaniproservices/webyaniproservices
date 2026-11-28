/**
 * Blog Post Page — Página individual de artículos
 */
import { useParams, Link } from "wouter";
import { Calendar, Clock, ChevronRight, Home } from "lucide-react";
import { useEffect } from "react";
import { optimizedBlogPosts } from "../lib/optimizedBlogPosts";

interface BlogPostData {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: "apostillas" | "migratorio" | "taxes" | "consulado" | "extranjeria" | "mociones";
  date: string;
  readTime: number;
  image?: string;
}

const blogPosts: BlogPostData[] = [
  ...optimizedBlogPosts as BlogPostData[],
  {
    id: "apostilla-guia-completa",
    title: "¿Cuándo necesitas una apostilla? Guía completa",
    excerpt: "Descubre qué es una apostilla, cuándo la necesitas, y cómo obtenerla de forma rápida y segura.",
    content: `# ¿Cuándo necesitas una apostilla? Guía completa

## ¿Qué es una apostilla?

Una apostilla es una certificación oficial que autentica el origen de un documento público. Es un sello que confirma que el documento es legítimo y puede ser utilizado en países que forman parte de la Convención de La Haya de 1961.

## ¿Cuándo necesitas una apostilla?

Necesitas una apostilla cuando:

- **Trámites migratorios**: Certificados de nacimiento, matrimonio, divorcio para visados o green card
- **Educación**: Diplomas o certificados académicos para estudiar en el extranjero
- **Negocios**: Documentos comerciales para operaciones internacionales
- **Herencias**: Testamentos y documentos notariados
- **Poder notarial**: Poderes para actuar en el extranjero

## Documentos que requieren apostilla

- Certificados de nacimiento
- Certificados de matrimonio
- Certificados de divorcio
- Diplomas y títulos académicos
- Certificados de antecedentes penales
- Documentos notariados
- Poderes
- Sentencias judiciales

## Tiempo de procesamiento

El tiempo varía según el estado y el tipo de documento:
- **Apostillas de documentos estatales**: 3-5 semanas
- **Apostillas de documentos federales**: 2-4 semanas
- **Apostillas de documentos judiciales**: 4-6 semanas

## ¿Cómo obtenemos tu apostilla?

1. **Recopilamos tus documentos** — Nos encargamos de obtener los documentos originales
2. **Procesamos la solicitud** — Presentamos los documentos ante la autoridad correspondiente
3. **Obtenemos la apostilla** — Recibimos el documento apostillado
4. **Te lo entregamos** — Te lo enviamos directamente a tu domicilio

## ¿Necesitas una apostilla?

Si tienes documentos que necesitan ser apostillados para trámites migratorios, educativos o comerciales, contáctanos.`,
    category: "apostillas",
    date: "2026-07-08",
    readTime: 5,
  },
  {
    id: "errores-comunes-formulario-i485",
    title: "5 errores comunes al llenar el formulario I-485 (Green Card)",
    excerpt: "Evita estos errores comunes que pueden retrasar o rechazar tu solicitud de green card.",
    content: `# 5 errores comunes al llenar el formulario I-485 (Green Card)

## Error 1: Información incompleta o inconsistente

**El problema**: Dejar campos en blanco o proporcionar información que no coincide con otros documentos.

**La solución**: Revisa cuidadosamente cada campo. La información debe ser consistente con tu certificado de nacimiento, pasaporte y otros documentos.

## Error 2: Fotografías que no cumplen los requisitos

**El problema**: Usar fotos con fondo de color, gafas de sol, o que no cumplan las especificaciones exactas de USCIS.

**La solución**: Las fotos deben ser:
- Fondo blanco
- Tomadas en los últimos 6 meses
- 2x2 pulgadas
- Sin gafas de sol ni sombreros

## Error 3: Firmas faltantes o incorrectas

**El problema**: Olvidar firmar el formulario o firmar en lugares incorrectos.

**La solución**: Revisa todas las páginas donde se requiere firma. Algunas deben estar notariadas.

## Error 4: Documentos de apoyo insuficientes o desorganizados

**El problema**: No incluir todos los documentos requeridos o presentarlos de forma desordenada.

**La solución**: Incluye:
- Certificado de nacimiento
- Certificado de matrimonio (si aplica)
- Antecedentes penales
- Radiografía de pecho
- Examen médico (I-693)
- Evidencia de solvencia económica

## Error 5: No completar el formulario I-864 (Affidavit of Support)

**El problema**: Olvidar este formulario crítico que demuestra que tienes recursos económicos.

**La solución**: Este formulario es obligatorio. Debe ser completado por alguien que gane al menos 125% del nivel de pobreza federal.

## Cómo evitar estos errores

Nuestro equipo de preparadores profesionales se encarga de revisar cada campo del formulario y asegurar que todos los documentos requeridos estén incluidos.`,
    category: "migratorio",
    date: "2026-07-07",
    readTime: 6,
  },
  {
    id: "diferencia-notarizacion-apostilla",
    title: "Diferencia entre notarización y apostilla: ¿Cuál necesitas?",
    excerpt: "Aprende las diferencias clave entre notarización y apostilla, y cuál es la correcta para tu situación.",
    content: `# Diferencia entre notarización y apostilla: ¿Cuál necesitas?

## ¿Qué es la notarización?

La notarización es un proceso local donde un **Notary Public** certifica que:
- Vio el documento original
- Verificó la identidad del firmante
- El firmante firmó voluntariamente

**Alcance**: Solo válida dentro de Estados Unidos

## ¿Qué es la apostilla?

La apostilla es una certificación internacional que autentica documentos públicos para uso en países que forman parte de la Convención de La Haya de 1961.

**Alcance**: Válida internacionalmente en más de 140 países

## Comparación rápida

| Aspecto | Notarización | Apostilla |
|--------|-------------|-----------|
| **Alcance** | Local (USA) | Internacional |
| **Validez** | Dentro de USA | 140+ países |
| **Quién la emite** | Notary Public | Autoridad estatal/federal |
| **Costo** | $5-25 | $10-50 |
| **Tiempo** | Inmediato | 3-6 semanas |
| **Documentos** | Cualquier documento | Solo documentos públicos |

## ¿Puedo usar notarización en lugar de apostilla?

**No**. Los países que requieren apostilla no aceptarán solo una notarización. Necesitas específicamente una apostilla de La Haya.

## ¿Necesitas una apostilla o notarización?

Si no estás seguro cuál necesitas, contáctanos. Nuestro equipo te ayudará a determinar exactamente qué documento requieres.`,
    category: "apostillas",
    date: "2026-07-06",
    readTime: 4,
  },
  {
    id: "guia-impuestos-residentes-extranjero",
    title: "Guía de impuestos para residentes en el extranjero (FEIE)",
    excerpt: "Descubre cómo declarar impuestos si vives fuera de USA y qué beneficios fiscales puedes aprovechar.",
    content: `# Guía de impuestos para residentes en el extranjero (FEIE)

## ¿Qué es la FEIE?

La Exclusión de Ingresos Ganados en el Extranjero (FEIE) es un beneficio fiscal que permite a ciudadanos estadounidenses que viven y trabajan en el extranjero excluir una cantidad determinada de ingresos ganados de sus impuestos federales.

## ¿Quién califica para la FEIE?

Para calificar, debes cumplir con una de estas dos pruebas:

### 1. Prueba de Presencia Física
- Estar fuera de Estados Unidos al menos 330 días en un período de 12 meses consecutivos
- Los días no necesitan ser consecutivos

### 2. Prueba de Residencia de Buen Criterio
- Ser residente de buen criterio en un país extranjero
- Haber vivido allí durante un año fiscal completo

## Cantidad de Exclusión para 2026

La cantidad máxima de ingresos que puedes excluir es de **$120,000** (aproximadamente, sujeto a ajustes anuales).

## Ventajas de la FEIE

- Reduce significativamente tu carga fiscal
- Aplica a ingresos ganados (salarios, trabajo independiente)
- Puedes seguir siendo ciudadano estadounidense
- Acceso a beneficios de Seguro Social

## Limitaciones

- No aplica a ingresos pasivos (intereses, dividendos, ganancias de capital)
- Debes presentar el Formulario 2555
- Debes mantener registros detallados de tu presencia física

## Cómo presentar la FEIE

1. Calcula tus ingresos ganados en el extranjero
2. Completa el Formulario 2555
3. Adjúntalo a tu declaración de impuestos (Formulario 1040)
4. Presenta antes de la fecha límite

## Errores comunes

- No mantener registros de viajes
- Confundir ingresos ganados con pasivos
- No presentar el Formulario 2555
- Perder la elegibilidad por viajar a USA demasiados días

## ¿Necesitas ayuda?

La FEIE puede ser compleja. Nuestro equipo de preparadores fiscales puede ayudarte a determinar si calificas y a presentar correctamente tu declaración.`,
    category: "taxes",
    date: "2026-07-05",
    readTime: 6,
  },
  {
    id: "tramites-consulado-cubano",
    title: "Trámites en el Consulado Cubano: Pasaportes y Visas",
    excerpt: "Información completa sobre los servicios disponibles en el Consulado Cubano y cómo solicitarlos.",
    content: `# Trámites en el Consulado Cubano: Pasaportes y Visas

## Servicios del Consulado Cubano

El Consulado Cubano ofrece varios servicios importantes para ciudadanos cubanos y sus familias.

## 1. Pasaportes Cubanos

### Requisitos
- Cédula de identidad cubana o pasaporte anterior
- Certificado de nacimiento
- Dos fotos tamaño pasaporte
- Solicitud completada
- Pago de la tarifa correspondiente

### Tiempos de procesamiento
- **Procesamiento regular**: 4-6 semanas
- **Procesamiento expedito**: 1-2 semanas (costo adicional)

### Costo
- Pasaporte de 5 años: $150-200
- Pasaporte de 10 años: $250-300
- Expedito: +$50

## 2. Visas de Retorno

Permite a ciudadanos cubanos regresar a Cuba después de emigrar.

### Requisitos
- Pasaporte cubano válido
- Solicitud de visa de retorno
- Comprobante de residencia en el extranjero
- Fotos
- Pago de tarifa

## 3. Certificados de Ciudadanía

Documento que certifica la ciudadanía cubana.

## 4. Poderes Notariados

Autorización para que alguien actúe en tu nombre en Cuba.

## Documentos Requeridos Generalmente

- Pasaporte o identificación válida
- Certificado de nacimiento apostillado
- Comprobante de residencia
- Fotos recientes
- Solicitudes completadas

## Tiempos de Espera Actuales

Los tiempos varían según el servicio:
- **Pasaportes**: 4-8 semanas
- **Visas de retorno**: 2-4 semanas
- **Certificados**: 3-6 semanas

## Consejos para Agilizar tu Trámite

1. Prepara todos los documentos con anticipación
2. Verifica que los documentos estén apostillados si es necesario
3. Completa correctamente todas las solicitudes
4. Paga las tarifas requeridas
5. Sigue el proceso de cita si es necesario

## ¿Necesitas ayuda?

Nuestro equipo puede asistirte en la preparación de documentos y trámites consulares.`,
    category: "consulado",
    date: "2026-07-04",
    readTime: 5,
  },
  {
    id: "visado-espana-requisitos",
    title: "Visado para España: Requisitos y Proceso Completo",
    excerpt: "Guía detallada sobre cómo solicitar un visado para España y qué documentos necesitas.",
    content: `# Visado para España: Requisitos y Proceso Completo

## Tipos de Visados para España

### 1. Visado de Corta Duración (Schengen)
Para estancias de hasta 90 días en 180 días.

**Categorías:**
- Turismo
- Negocios
- Visita familiar
- Eventos culturales

### 2. Visado de Larga Duración
Para estancias mayores a 90 días.

**Categorías:**
- Trabajo
- Estudios
- Reagrupación familiar
- Residencia
- Emprendedor

## Requisitos Generales

### Documentación Básica
- Pasaporte válido por al menos 3 meses después de la salida
- Formulario de solicitud completado
- 2 fotos tamaño pasaporte
- Comprobante de pago de tarifa

### Documentación Específica por Tipo

**Para Turismo:**
- Reserva de hotel o alojamiento
- Pasajes aéreos de ida y vuelta
- Comprobante de fondos económicos
- Seguro de viaje

**Para Trabajo:**
- Oferta de trabajo
- Contrato laboral
- Comprobante de cualificación
- Antecedentes penales

## Documentos Apostillados

Los siguientes documentos deben estar apostillados:
- Certificado de nacimiento
- Certificado de matrimonio
- Certificado de divorcio
- Antecedentes penales
- Diplomas/títulos académicos

## Proceso de Solicitud

1. **Cita previa**: Solicita cita en la embajada o consulado
2. **Presentación**: Entrega documentación completa
3. **Entrevista**: Posible entrevista consular
4. **Procesamiento**: 15-30 días hábiles
5. **Recogida**: Retira tu pasaporte con el visado

## Tarifas (2026)

- **Visado Schengen**: €80-120
- **Visado de Larga Duración**: €150-200
- **Menores de 6 años**: Exento
- **Estudiantes**: €40

## Tiempos de Procesamiento

- **Normal**: 15-30 días hábiles
- **Expedito**: 5-10 días hábiles (costo adicional)

## Consejos Importantes

1. Solicita con anticipación (mínimo 2 meses)
2. Asegúrate de que todos los documentos estén apostillados
3. Proporciona documentación clara y legible
4. Sé honesto en tu solicitud
5. Mantén copias de todos los documentos

## ¿Necesitas Ayuda?

Nuestro equipo puede ayudarte a preparar toda la documentación necesaria para tu visado a España.`,
    category: "consulado",
    date: "2026-07-03",
    readTime: 7,
  },
];

export default function BlogPostPage() {
  const params = useParams();
  const postId = params.id as string;

  const post = blogPosts.find((p) => p.id === postId);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#F8F6F1] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#001A5E] mb-4">Artículo no encontrado</h1>
          <p className="text-gray-600 mb-8">Lo siento, el artículo que buscas no existe.</p>
          <a
            href="/blog"
            className="inline-block bg-[#F1BB4C] text-[#001A5E] px-8 py-3 rounded-lg font-semibold hover:bg-[#F1BB4C]/90 transition-colors"
          >
            Volver al blog
          </a>
        </div>
      </div>
    );
  }

  // Actualizar meta tags para SEO del artículo
  useEffect(() => {
    const categoryLabel = {
      apostillas: "Apostillas",
      migratorio: "Migratorio USCIS",
      taxes: "Taxes e Impuestos",
      consulado: "Consulado Cubano",
      extranjeria: "Extranjería España",
      mociones: "Mociones Pro Se",
    }[post.category] ?? post.category;

    document.title = `${post.title.substring(0, 55)} | Yani Pro Services`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", post.excerpt.substring(0, 155));

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", post.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", post.excerpt.substring(0, 155));

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute("content", `https://yaniproservices.com/blog/${post.id}`);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", `https://yaniproservices.com/blog/${post.id}`);

    // Breadcrumb schema JSON-LD
    const existingSchema = document.getElementById("breadcrumb-schema");
    if (existingSchema) existingSchema.remove();

    const schema = document.createElement("script");
    schema.id = "breadcrumb-schema";
    schema.type = "application/ld+json";
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: "https://yaniproservices.com" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://yaniproservices.com/blog" },
        { "@type": "ListItem", position: 3, name: categoryLabel, item: `https://yaniproservices.com/blog?categoria=${post.category}` },
        { "@type": "ListItem", position: 4, name: post.title, item: `https://yaniproservices.com/blog/${post.id}` },
      ],
    });
    document.head.appendChild(schema);

    return () => {
      document.getElementById("breadcrumb-schema")?.remove();
    };
  }, [post]);

  const categoryLabel = {
    apostillas: "Apostillas",
    migratorio: "Migratorio USCIS",
    taxes: "Taxes e Impuestos",
    consulado: "Consulado Cubano",
    extranjeria: "Extranjería España",
    mociones: "Mociones Pro Se",
  }[post.category] ?? post.category;

  return (
    <div className="bg-[#F8F6F1]">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="bg-white border-b border-gray-100 py-3 px-4">
        <div className="max-w-4xl mx-auto">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-gray-500">
            <li className="flex items-center gap-1">
              <Link href="/" className="flex items-center gap-1 hover:text-[#001A5E] transition-colors no-underline">
                <Home size={14} />
                <span>Inicio</span>
              </Link>
            </li>
            <li className="flex items-center gap-1">
              <ChevronRight size={14} className="text-gray-300" />
              <Link href="/blog" className="hover:text-[#001A5E] transition-colors no-underline">Blog</Link>
            </li>
            <li className="flex items-center gap-1">
              <ChevronRight size={14} className="text-gray-300" />
              <Link href={`/blog?categoria=${post.category}`} className="hover:text-[#001A5E] transition-colors no-underline">{categoryLabel}</Link>
            </li>
            <li className="flex items-center gap-1">
              <ChevronRight size={14} className="text-gray-300" />
              <span className="text-[#001A5E] font-medium truncate max-w-[200px] md:max-w-none">{post.title}</span>
            </li>
          </ol>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-[#001A5E] text-white py-8 md:py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-4 md:mb-6">
            <span className="text-xs md:text-sm font-semibold text-[#F1BB4C] uppercase">
              {categoryLabel}
            </span>
          </div>
          <h1 className="text-2xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight">{post.title}</h1>
          <div className="flex flex-wrap items-center gap-3 md:gap-6 text-gray-200 text-sm md:text-base">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="md:w-[18px] md:h-[18px]" />
              <span>{new Date(post.date).toLocaleDateString("es-ES")}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} className="md:w-[18px] md:h-[18px]" />
              <span>{post.readTime} min</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-8 md:py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <article className="bg-white rounded-lg shadow-md p-4 md:p-12">
            <div className="text-gray-700 leading-relaxed whitespace-pre-wrap prose prose-sm md:prose-lg max-w-none text-sm md:text-base">
              {post.content.split('\n').map((line, idx) => {
                if (line.startsWith('# ')) {
                  return <h1 key={idx} className="text-3xl font-bold mt-6 mb-4 text-[#001A5E]">{line.substring(2)}</h1>;
                }
                if (line.startsWith('## ')) {
                  return <h2 key={idx} className="text-2xl font-bold mt-5 mb-3 text-[#001A5E]">{line.substring(3)}</h2>;
                }
                if (line.startsWith('### ')) {
                  return <h3 key={idx} className="text-xl font-bold mt-4 mb-2 text-[#001A5E]">{line.substring(4)}</h3>;
                }
                if (line.startsWith('- ')) {
                  return <li key={idx} className="ml-6 mb-2">{line.substring(2)}</li>;
                }
                if (line.startsWith('|')) {
                  return null; // Skip table lines for now
                }
                if (line.trim() === '') {
                  return <br key={idx} />;
                }
                return <p key={idx} className="mb-4">{line}</p>;
              })}
            </div>
          </article>

          {/* CTA Section — context-aware */}
          {post.id === "traduccion-notarizada-uscis" ? (
            <div className="mt-8 md:mt-16 rounded-2xl overflow-hidden shadow-lg">
              {/* Top accent bar */}
              <div className="h-1.5 bg-gradient-to-r from-[#F1BB4C] via-[#E8A834] to-[#F1BB4C]" />
              <div className="bg-[#001A5E] text-white p-6 md:p-10">
                <div className="max-w-2xl mx-auto text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#F1BB4C]/15 border border-[#F1BB4C]/30 mb-5">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-[#F1BB4C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold mb-3">
                    ¿Necesitas una traducción certificada para USCIS?
                  </h2>
                  <p className="text-[#F8F6F1]/75 text-sm md:text-base mb-2 leading-relaxed">
                    Nuestras traducciones incluyen declaración jurada del traductor y notarización. Listas para presentar ante USCIS o cualquier agencia federal.
                  </p>
                  <p className="text-[#F1BB4C] text-sm font-semibold mb-7">
                    Español ↔ Inglés · Entrega rápida · Aceptadas por USCIS
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href="https://wa.me/14323161650?text=Hola%20Yanieris%20%F0%9F%91%8B%20Le%C3%AD%20tu%20art%C3%ADculo%20sobre%20traducciones%20para%20USCIS%20y%20necesito%20una%20traducci%C3%B3n%20certificada%20y%20notarizada.%20¿Me%20puedes%20dar%20m%C3%A1s%20informaci%C3%B3n%3F"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#F1BB4C] text-[#001A5E] px-6 py-3 rounded-xl font-bold text-sm md:text-base hover:bg-[#E8A834] transition-all duration-200 active:scale-[0.97] shadow-lg shadow-[#F1BB4C]/20"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                      Solicitar por WhatsApp
                    </a>
                    <a
                      href="/traduccion-certificada"
                      className="inline-flex items-center justify-center gap-2 border-2 border-[#F1BB4C]/40 text-[#F8F6F1] px-6 py-3 rounded-xl font-semibold text-sm md:text-base hover:border-[#F1BB4C] hover:bg-[#F1BB4C]/10 transition-all duration-200 active:scale-[0.97]"
                    >
                      Ver el servicio
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-8 md:mt-16 bg-[#001A5E] text-white rounded-lg p-6 md:p-8 text-center">
              <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">¿Necesitas ayuda?</h2>
              <p className="mb-4 md:mb-6 text-gray-200 text-sm md:text-base">
                Nuestro equipo de profesionales está listo para ayudarte con tus trámites
              </p>
              <a
                href="/contacto"
                className="inline-block bg-[#F1BB4C] text-[#001A5E] px-6 md:px-8 py-2 md:py-3 rounded-lg font-semibold hover:bg-[#F1BB4C]/90 transition-colors text-sm md:text-base"
              >
                Contáctanos
              </a>
            </div>
          )}

          {/* Disclaimer */}
          <div className="mt-8 md:mt-10 border border-[#001A5E]/10 rounded-xl bg-[#F8F6F1]/60 px-5 py-4 text-center">
            <p className="text-xs text-[#001A5E]/55 leading-relaxed">
              <span className="font-semibold text-[#001A5E]/70">Aviso legal:</span> El contenido de este artículo es exclusivamente informativo y educativo. No constituye asesoría legal, migratoria ni fiscal, ni establece una relación profesional de ningún tipo. Para orientación específica sobre tu caso, consulta con un abogado de inmigración o un profesional autorizado.
            </p>
          </div>

          {/* Back to Blog */}
          <div className="mt-6 md:mt-8 text-center">
            <a
              href="/blog"
              className="text-[#001A5E] font-semibold hover:text-[#F1BB4C] transition-colors text-sm md:text-base"
            >
              ← Volver al blog
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
