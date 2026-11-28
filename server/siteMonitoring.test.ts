import { describe, expect, it } from "vitest";
import { analyzeHomepageSeo, decideAuditEmailType } from "./scheduled/siteMonitoring";

const validHtml = `
  <!doctype html>
  <html lang="es">
    <head>
      <title>Trámites Migratorios Profesionales | Yani Pro Services</title>
      <meta name="description" content="Servicios profesionales para trámites migratorios, USCIS, extranjería, notaría y traducciones certificadas con atención personalizada." />
      <meta name="keywords" content="inmigración, trámites migratorios, USCIS, extranjería, notary public" />
      <meta property="og:title" content="Yani Pro Services" />
      <meta property="og:description" content="Servicios profesionales de inmigración y trámites migratorios." />
      <meta property="og:image" content="https://yaniproservices.com/og-image.png" />
      <link rel="canonical" href="https://yaniproservices.com/" />
    </head>
  </html>
`;

describe("site monitoring SEO analysis", () => {
  it("accepts the current SEO limits when all metadata is present", () => {
    const result = analyzeHomepageSeo(validHtml);

    expect(result.issues).toEqual([]);
    expect(result.seo.titleLength).toBeGreaterThanOrEqual(30);
    expect(result.seo.titleLength).toBeLessThanOrEqual(60);
    expect(result.seo.descriptionLength).toBeGreaterThanOrEqual(50);
    expect(result.seo.descriptionLength).toBeLessThanOrEqual(160);
    expect(result.seo.keywordCount).toBe(5);
    expect(result.seo.hasOpenGraph).toBe(true);
  });

  it("reports missing or out-of-range SEO metadata", () => {
    const result = analyzeHomepageSeo(`
      <html><head>
        <title>Corto</title>
        <meta name="description" content="Breve" />
        <meta name="keywords" content="uno" />
      </head></html>
    `);

    expect(result.issues.map(issue => issue.code)).toEqual([
      "seo-title-length",
      "seo-description-length",
      "seo-keywords-count",
      "seo-canonical",
      "seo-open-graph",
    ]);
  });
});

describe("site monitoring email deduplication", () => {
  it("does not repeat an alert for the same incident fingerprint", () => {
    expect(decideAuditEmailType(
      "health",
      { status: "down", lastAlertedFingerprint: "same-incident" },
      { status: "down", fingerprint: "same-incident" },
    )).toBeNull();
  });

  it("alerts for a new incident and reports recovery", () => {
    expect(decideAuditEmailType(
      "health",
      { status: "healthy", lastAlertedFingerprint: null },
      { status: "down", fingerprint: "new-incident" },
    )).toBe("alert");

    expect(decideAuditEmailType(
      "health",
      { status: "down", lastAlertedFingerprint: "old-incident" },
      { status: "healthy", fingerprint: "healthy" },
    )).toBe("recovery");
  });

  it("always produces the scheduled weekly report", () => {
    expect(decideAuditEmailType(
      "weekly",
      undefined,
      { status: "healthy", fingerprint: "healthy" },
    )).toBe("weekly");
  });
});
