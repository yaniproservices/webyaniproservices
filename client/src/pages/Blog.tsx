/**
 * Blog Page — Artículos educativos sobre inmigración, apostillas y trámites
 */
import { Link } from "wouter";
import { Calendar, ArrowRight, Search, X } from "lucide-react";
import { useState, useMemo } from "react";
import { optimizedBlogPosts } from "../lib/optimizedBlogPosts";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: "apostillas" | "migratorio" | "taxes" | "consulado" | "extranjeria" | "mociones";
  date: string;
  readTime: number;
  image?: string;
}

const blogPosts: BlogPost[] = [
  ...optimizedBlogPosts as BlogPost[],
];

const oldBlogPosts: BlogPost[] = [
  {
    id: "apostilla-guia-completa",
    title: "¿Cuándo necesitas una apostilla? Guía completa",
    excerpt: "Descubre qué es una apostilla, cuándo la necesitas, y cómo obtenerla de forma rápida y segura.",
    content: `
# ¿Cuándo necesitas una apostilla? Guía completa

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

## Diferencia entre apostilla y notarización

- **Apostilla**: Certificación internacional de La Haya para documentos públicos
- **Notarización**: Certificación local que un notario público autentica un documento

## ¿Necesitas una apostilla?

Si tienes documentos que necesitan ser apostillados para trámites migratorios, educativos o comerciales, contáctanos. Nos encargamos de todo el proceso para que no tengas que preocuparte.
    `,
    category: "apostillas",
    date: "2026-07-08",
    readTime: 5,
  },
  {
    id: "errores-comunes-formulario-i485",
    title: "5 errores comunes al llenar el formulario I-485 (Green Card)",
    excerpt: "Evita estos errores comunes que pueden retrasar o rechazar tu solicitud de green card.",
    content: `
# 5 errores comunes al llenar el formulario I-485 (Green Card)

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

Nuestro equipo de preparadores profesionales se encarga de:
- Revisar cada campo del formulario
- Verificar que toda la información sea consistente
- Asegurar que todos los documentos requeridos estén incluidos
- Organizar los documentos de forma profesional

No dejes que errores simples rechacen tu solicitud. Contáctanos para una preparación profesional de tu I-485.
    `,
    category: "migratorio",
    date: "2026-07-07",
    readTime: 6,
  },
  {
    id: "diferencia-notarizacion-apostilla",
    title: "Diferencia entre notarización y apostilla: ¿Cuál necesitas?",
    excerpt: "Aprende las diferencias clave entre notarización y apostilla, y cuál es la correcta para tu situación.",
    content: `
# Diferencia entre notarización y apostilla: ¿Cuál necesitas?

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

## Ejemplos de cuándo necesitas cada una

### Necesitas notarización cuando:
- Firmas un poder notarial para usar en USA
- Autentificas un documento para un banco local
- Necesitas certificar una firma en USA

### Necesitas apostilla cuando:
- Solicitas un visado en el extranjero
- Necesitas certificados de nacimiento para inmigración
- Estudias en el extranjero
- Trabajas internacionalmente

## ¿Puedo usar notarización en lugar de apostilla?

**No**. Los países que requieren apostilla no aceptarán solo una notarización. Necesitas específicamente una apostilla de La Haya.

## ¿Necesitas una apostilla o notarización?

Si no estás seguro cuál necesitas, contáctanos. Nuestro equipo te ayudará a determinar exactamente qué documento requieres para tu situación específica.
    `,
    category: "apostillas",
    date: "2026-07-06",
    readTime: 4,
  },
  {
    id: "guia-impuestos-residentes-extranjero",
    title: "Guía de impuestos para residentes en el extranjero (FEIE)",
    excerpt: "Descubre cómo declarar impuestos si vives fuera de USA y qué beneficios fiscales puedes aprovechar.",
    content: `
# Guía de impuestos para residentes en el extranjero (FEIE)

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

La FEIE puede ser compleja. Nuestro equipo de preparadores fiscales puede ayudarte a determinar si calificas y a presentar correctamente tu declaración.
    `,
    category: "taxes",
    date: "2026-07-05",
    readTime: 6,
  },
  {
    id: "tramites-consulado-cubano",
    title: "Trámites en el Consulado Cubano: Pasaportes y Visas",
    excerpt: "Información completa sobre los servicios disponibles en el Consulado Cubano y cómo solicitarlos.",
    content: `
# Trámites en el Consulado Cubano: Pasaportes y Visas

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

Nuestro equipo puede asistirte en la preparación de documentos y trámites consulares. Contáctanos para más información.
    `,
    category: "consulado",
    date: "2026-07-04",
    readTime: 5,
  },
  {
    id: "visado-espana-requisitos",
    title: "Visado para España: Requisitos y Proceso Completo",
    excerpt: "Guía detallada sobre cómo solicitar un visado para España y qué documentos necesitas.",
    content: `
# Visado para España: Requisitos y Proceso Completo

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

Nuestro equipo puede ayudarte a preparar toda la documentación necesaria para tu visado a España. Contáctanos para una consulta.
    `,
    category: "extranjeria",
    date: "2026-07-03",
    readTime: 7,
  },
];

export default function Blog() {
  // Obtener parámetro de búsqueda de la URL
  const urlParams = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');
  const initialSearch = urlParams.get('search') || '';
  
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Get unique categories
  const categories = Array.from(new Set(blogPosts.map((post) => post.category)));
  const categoryLabels: Record<string, string> = {
    apostillas: "Apostillas",
    migratorio: "Migratorio",
    taxes: "Taxes",
    consulado: "Consulado",
    extranjeria: "Extranjería",
    mociones: "Mociones",
  };

  // Filter and search posts
  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !selectedCategory || post.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#F8F6F1]">
      {/* Hero Section */}
      <section className="bg-[#001A5E] text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-1 bg-[#F1BB4C] mx-auto mb-6"></div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
          <p className="text-lg text-gray-200">
            Artículos educativos sobre inmigración, apostillas, trámites y más
          </p>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-12 px-4 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-3 mb-6">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-full font-semibold transition-all ${
                selectedCategory === null
                  ? "bg-[#001A5E] text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Todos
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-semibold transition-all ${
                  selectedCategory === category
                    ? "bg-[#F1BB4C] text-[#001A5E]"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {categoryLabels[category]}
              </button>
            ))}
          </div>

          {/* Results count */}
          <div className="text-sm text-gray-600">
            {filteredPosts.length} artículo{filteredPosts.length !== 1 ? "s" : ""} encontrado{filteredPosts.length !== 1 ? "s" : ""}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {filteredPosts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
              <Link key={post.id} href={`/blog/${post.id}`} className="group no-underline">
                <article className="bg-white rounded-lg shadow-md overflow-hidden h-full blog-card blog-card-entrance">
                  {/* Post Header */}
                  <div className="p-6 pb-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-[#F1BB4C] uppercase blog-category-badge">
                        {post.category === "apostillas" && "Apostillas"}
                        {post.category === "migratorio" && "Migratorio"}
                        {post.category === "taxes" && "Taxes"}
                        {post.category === "consulado" && "Consulado"}
                        {post.category === "extranjeria" && "Extranjería"}
                        {post.category === "mociones" && "Mociones"}
                      </span>
                      <span className="text-xs text-gray-500 blog-read-time">{post.readTime} min</span>
                    </div>

                    <h2 className="text-xl font-bold text-[#001A5E] mb-3 blog-card-title">
                      {post.title}
                    </h2>

                    <p className="text-gray-600 text-sm mb-4 blog-excerpt">{post.excerpt}</p>
                  </div>

                  {/* Post Footer */}
                  <div className="px-6 py-4 blog-card-divider flex items-center justify-between blog-card-footer">
                    <div className="flex items-center text-gray-500 text-xs">
                      <Calendar size={14} className="mr-2" />
                      {new Date(post.date).toLocaleDateString("es-ES")}
                    </div>
                    <ArrowRight size={18} className="text-[#F1BB4C] blog-arrow-icon" />
                  </div>
                </article>
              </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-gray-600 mb-4">No se encontraron artículos que coincidan con tu búsqueda.</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory(null);
                }}
                className="px-6 py-2 bg-[#F1BB4C] text-[#001A5E] rounded-lg font-semibold hover:bg-[#F1BB4C]/90 transition-colors"
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#001A5E] text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">¿Necesitas ayuda con tus trámites?</h2>
          <p className="text-lg mb-8 text-gray-200">
            Nuestro equipo de profesionales está listo para ayudarte
          </p>
          <Link href="/contacto" className="inline-block bg-[#F1BB4C] text-[#001A5E] px-8 py-3 rounded-lg font-semibold hover:bg-[#F1BB4C]/90 transition-colors no-underline">
            Contáctanos
          </Link>
        </div>
      </section>
    </div>
  );
}
