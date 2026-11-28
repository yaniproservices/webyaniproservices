/**
 * SEOHead Component — Agrega meta tags y schema markup para SEO
 * Incluye Open Graph, canonical tags, y JSON-LD schema
 */

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: "website" | "article" | "business.business";
  schemaType?: "Organization" | "LocalBusiness" | "Service" | "FAQPage" | "BreadcrumbList";
  schema?: Record<string, any>;
}

export function SEOHead({
  title,
  description,
  keywords = "inmigración, trámites migratorios, USCIS, extranjería, consulado, taxes, notary public",
  image = "https://yani-pro-services.manus.space/og-image.jpg",
  url = typeof window !== "undefined" ? window.location.href : "https://yani-pro-services.manus.space",
  type = "website",
  schemaType = "Organization",
  schema,
}: SEOHeadProps) {
  // Actualizar título del documento
  if (typeof document !== "undefined") {
    document.title = `${title} | Yani Pro Services & Travel`;
  }

  // Schema markup base
  const baseSchema = {
    "@context": "https://schema.org",
    "@type": schemaType,
    name: "Yani Pro Services & Travel",
    description,
    url: "https://yani-pro-services.manus.space",
    telephone: "+1-202-XXX-XXXX", // Reemplazar con número real
    email: "info@yanipro.com", // Reemplazar con email real
    address: {
      "@type": "PostalAddress",
      addressCountry: "US",
      addressRegion: "DC",
    },
    sameAs: [
      "https://www.facebook.com/yanipro",
      "https://www.instagram.com/yanipro",
      "https://www.linkedin.com/company/yanipro",
    ],
    ...(schema || {}),
  };

  return (
    <>
      {/* Meta tags básicos */}
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="language" content="es" />
      <meta name="author" content="Yani Pro Services & Travel" />

      {/* Open Graph tags (para redes sociales) */}
      <meta property="og:title" content={`${title} | Yani Pro Services & Travel`} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Yani Pro Services & Travel" />
      <meta property="og:locale" content="es_ES" />

      {/* Twitter Card tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={`${title} | Yani Pro Services & Travel`} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Canonical tag */}
      <link rel="canonical" href={url} />

      {/* JSON-LD Schema Markup */}
      <script type="application/ld+json">{JSON.stringify(baseSchema)}</script>

      {/* Additional SEO tags */}
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />
      <meta name="bingbot" content="index, follow" />
      <meta name="revisit-after" content="7 days" />
    </>
  );
}

/**
 * Hook para actualizar meta tags dinámicamente
 */
export function useSEO(props: SEOHeadProps) {
  if (typeof document === "undefined") return;

  // Actualizar título
  document.title = `${props.title} | Yani Pro Services & Travel`;

  // Actualizar meta description
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.setAttribute("content", props.description);

  // Actualizar meta keywords
  const keywordsMeta = document.querySelector('meta[name="keywords"]');
  if (keywordsMeta) keywordsMeta.setAttribute("content", props.keywords || "");

  // Actualizar canonical
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute("href", props.url || window.location.href);

  // Actualizar Open Graph
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", `${props.title} | Yani Pro Services & Travel`);

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute("content", props.description);

  const ogImage = document.querySelector('meta[property="og:image"]');
  if (ogImage) ogImage.setAttribute("content", props.image || "");

  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute("content", props.url || window.location.href);
}
