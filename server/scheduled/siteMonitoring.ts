import { createHash } from "crypto";
import type { Request, Response } from "express";
import { getSiteMonitorStatus, upsertSiteMonitorStatus } from "../db";
import { sendEmail } from "../_core/email";
import { notifyOwner } from "../_core/notification";
import { sdk } from "../_core/sdk";

const BASE_URL = "https://yaniproservices.com";
const OFFICE_EMAIL = "office@yaniproservices.com";
const MONITOR_SCOPE = "production";
const ESSENTIAL_PATHS = ["/", "/servicios", "/contacto", "/consulta-pagada", "/blog", "/sitemap.xml", "/robots.txt"];

export type AuditSeverity = "critical" | "warning";

export interface AuditIssue {
  code: string;
  severity: AuditSeverity;
  message: string;
}

export interface PageCheck {
  path: string;
  status: number;
  durationMs: number;
  ok: boolean;
}

export interface SiteAuditResult {
  checkedAt: string;
  baseUrl: string;
  status: "healthy" | "degraded" | "down";
  score: number;
  pages: PageCheck[];
  issues: AuditIssue[];
  seo: {
    title: string;
    titleLength: number;
    description: string;
    descriptionLength: number;
    keywordCount: number;
    canonical: string;
    hasOpenGraph: boolean;
  };
  fingerprint: string;
}

export type AuditEmailType = "weekly" | "alert" | "recovery" | null;

export function decideAuditEmailType(
  mode: "health" | "weekly",
  previous: { status: "healthy" | "degraded" | "down"; lastAlertedFingerprint: string | null } | undefined,
  result: Pick<SiteAuditResult, "status" | "fingerprint">,
): AuditEmailType {
  if (mode === "weekly") return "weekly";
  if (result.status === "down" && previous?.lastAlertedFingerprint !== result.fingerprint) return "alert";
  if (previous?.status === "down" && result.status !== "down") return "recovery";
  return null;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>'"]/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;",
  })[character] ?? character);
}

function getTagAttribute(tag: string, attribute: string): string {
  const match = tag.match(new RegExp(`${attribute}\\s*=\\s*["']([^"']*)["']`, "i"));
  return match?.[1]?.trim() ?? "";
}

function getMetaContent(html: string, key: string): string {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  const target = tags.find(tag => {
    const name = getTagAttribute(tag, "name");
    const property = getTagAttribute(tag, "property");
    return name.toLowerCase() === key.toLowerCase() || property.toLowerCase() === key.toLowerCase();
  });
  return target ? getTagAttribute(target, "content") : "";
}

function getCanonical(html: string): string {
  const tags = html.match(/<link\b[^>]*>/gi) ?? [];
  const canonical = tags.find(tag => getTagAttribute(tag, "rel").toLowerCase() === "canonical");
  return canonical ? getTagAttribute(canonical, "href") : "";
}

export function analyzeHomepageSeo(html: string): Pick<SiteAuditResult, "seo" | "issues"> {
  const issues: AuditIssue[] = [];
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? "";
  const description = getMetaContent(html, "description");
  const keywords = getMetaContent(html, "keywords")
    .split(",")
    .map(keyword => keyword.trim())
    .filter(Boolean);
  const canonical = getCanonical(html);
  const hasOpenGraph = ["og:title", "og:description", "og:image"].every(key => Boolean(getMetaContent(html, key)));

  if (title.length < 30 || title.length > 60) {
    issues.push({ code: "seo-title-length", severity: "warning", message: `El título tiene ${title.length} caracteres; debe tener entre 30 y 60.` });
  }
  if (description.length < 50 || description.length > 160) {
    issues.push({ code: "seo-description-length", severity: "warning", message: `La descripción tiene ${description.length} caracteres; debe tener entre 50 y 160.` });
  }
  if (keywords.length < 3 || keywords.length > 8) {
    issues.push({ code: "seo-keywords-count", severity: "warning", message: `Hay ${keywords.length} palabras clave; debe haber entre 3 y 8.` });
  }
  if (!canonical || !canonical.includes("yaniproservices.com")) {
    issues.push({ code: "seo-canonical", severity: "warning", message: "Falta una URL canonical válida de yaniproservices.com." });
  }
  if (!hasOpenGraph) {
    issues.push({ code: "seo-open-graph", severity: "warning", message: "Falta uno o más metadatos Open Graph esenciales." });
  }

  return {
    seo: {
      title,
      titleLength: title.length,
      description,
      descriptionLength: description.length,
      keywordCount: keywords.length,
      canonical,
      hasOpenGraph,
    },
    issues,
  };
}

async function fetchPage(path: string): Promise<{ check: PageCheck; body: string }> {
  const startedAt = Date.now();
  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      redirect: "follow",
      headers: { "User-Agent": "YaniProServices-Monitor/1.0" },
      signal: AbortSignal.timeout(12_000),
    });
    return {
      check: { path, status: response.status, durationMs: Date.now() - startedAt, ok: response.ok },
      body: await response.text(),
    };
  } catch (error) {
    return {
      check: { path, status: 0, durationMs: Date.now() - startedAt, ok: false },
      body: error instanceof Error ? error.message : "Error de red desconocido",
    };
  }
}

export async function runSiteAudit(): Promise<SiteAuditResult> {
  const responses = await Promise.all(ESSENTIAL_PATHS.map(fetchPage));
  const pages = responses.map(response => response.check);
  const issues: AuditIssue[] = [];

  for (const page of pages) {
    if (!page.ok) {
      issues.push({ code: `availability:${page.path}`, severity: "critical", message: `${page.path} respondió con HTTP ${page.status || "sin respuesta"}.` });
    } else if (page.durationMs > 6_000) {
      issues.push({ code: `slow:${page.path}`, severity: "warning", message: `${page.path} tardó ${page.durationMs} ms en responder.` });
    }
  }

  const homeHtml = responses.find(response => response.check.path === "/")?.body ?? "";
  if (!/Yani Pro Services/i.test(homeHtml)) {
    issues.push({ code: "brand-content-missing", severity: "critical", message: "La página principal no contiene la marca Yani Pro Services." });
  }

  const seoAnalysis = analyzeHomepageSeo(homeHtml);
  issues.push(...seoAnalysis.issues);

  const sitemap = responses.find(response => response.check.path === "/sitemap.xml")?.body ?? "";
  if (!/<urlset\b/i.test(sitemap) || !ESSENTIAL_PATHS.slice(0, 5).every(path => sitemap.includes(`${BASE_URL}${path}`))) {
    issues.push({ code: "sitemap-invalid", severity: "critical", message: "El sitemap no es válido o no contiene todas las rutas esenciales." });
  }

  const robots = responses.find(response => response.check.path === "/robots.txt")?.body ?? "";
  if (!/Sitemap:\s*https:\/\/yaniproservices\.com\/sitemap\.xml/i.test(robots) || /^Disallow:\s*\/\s*$/im.test(robots)) {
    issues.push({ code: "robots-invalid", severity: "warning", message: "robots.txt no declara correctamente el sitemap o bloquea el rastreo general." });
  }

  const criticalCount = issues.filter(issue => issue.severity === "critical").length;
  const warningCount = issues.length - criticalCount;
  const status = criticalCount > 0 ? "down" : warningCount > 0 ? "degraded" : "healthy";
  const score = Math.max(0, 100 - criticalCount * 25 - warningCount * 8);
  const fingerprint = createHash("sha256")
    .update(issues.map(issue => `${issue.severity}:${issue.code}:${issue.message}`).sort().join("|"))
    .digest("hex");

  return {
    checkedAt: new Date().toISOString(),
    baseUrl: BASE_URL,
    status,
    score,
    pages,
    issues,
    seo: seoAnalysis.seo,
    fingerprint,
  };
}

function buildAuditEmail(result: SiteAuditResult, kind: "weekly" | "alert" | "recovery"): { subject: string; html: string } {
  const label = result.status === "healthy" ? "Saludable" : result.status === "degraded" ? "Con advertencias" : "Requiere atención";
  const subject = kind === "weekly"
    ? `Reporte semanal web: ${result.score}/100 — Yani Pro Services`
    : kind === "recovery"
      ? "Sitio web recuperado — Yani Pro Services"
      : "Alerta: problema detectado en yaniproservices.com";
  const pageRows = result.pages.map(page => `<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">${escapeHtml(page.path)}</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">${page.status || "Sin respuesta"}</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">${page.durationMs} ms</td></tr>`).join("");
  const issueRows = result.issues.length
    ? result.issues.map(issue => `<li style="margin-bottom:8px;"><strong>${issue.severity === "critical" ? "Crítico" : "Aviso"}:</strong> ${escapeHtml(issue.message)}</li>`).join("")
    : "<li>No se detectaron problemas.</li>";

  return {
    subject,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:720px;margin:0 auto;color:#001A5E;">
        <div style="background:#001A5E;color:#fff;padding:22px 26px;border-radius:12px 12px 0 0;">
          <h2 style="margin:0;">${kind === "weekly" ? "Reporte semanal de salud y SEO" : kind === "recovery" ? "El sitio volvió a estar disponible" : "Alerta automática del sitio"}</h2>
        </div>
        <div style="border:1px solid #e5e7eb;border-top:0;padding:24px;border-radius:0 0 12px 12px;">
          <p><strong>Estado:</strong> ${label}</p>
          <p><strong>Puntaje:</strong> ${result.score}/100</p>
          <p><strong>Revisión:</strong> ${new Date(result.checkedAt).toLocaleString("es-US", { timeZone: "America/Chicago" })}</p>
          <h3>Disponibilidad y velocidad</h3>
          <table style="width:100%;border-collapse:collapse;"><thead><tr><th align="left">Ruta</th><th align="left">HTTP</th><th align="left">Tiempo</th></tr></thead><tbody>${pageRows}</tbody></table>
          <h3>SEO principal</h3>
          <p>Título: ${result.seo.titleLength} caracteres · Descripción: ${result.seo.descriptionLength} caracteres · Palabras clave: ${result.seo.keywordCount} · Open Graph: ${result.seo.hasOpenGraph ? "Correcto" : "Incompleto"}</p>
          <h3>Hallazgos</h3>
          <ul>${issueRows}</ul>
          <p style="margin-top:24px;color:#6b7280;font-size:13px;">Reporte automático de Yani Pro Services.</p>
        </div>
      </div>
    `,
  };
}

async function handleAudit(req: Request, res: Response, mode: "health" | "weekly") {
  try {
    const user = await sdk.authenticateRequest(req);
    if (!user.isCron || !user.taskUid) return res.status(403).json({ error: "cron-only" });

    const previous = await getSiteMonitorStatus(MONITOR_SCOPE);
    const result = await runSiteAudit();
    const now = new Date();
    let lastAlertedFingerprint = previous?.lastAlertedFingerprint ?? null;
    let lastAlertedAt = previous?.lastAlertedAt ?? null;
    let lastReportedAt = previous?.lastReportedAt ?? null;
    const emailType = decideAuditEmailType(mode, previous, result);

    let deliveryChannel: "email" | "owner-notification" | null = null;

    if (emailType) {
      const email = buildAuditEmail(result, emailType);
      const sent = await sendEmail({ to: OFFICE_EMAIL, subject: email.subject, html: email.html, replyTo: OFFICE_EMAIL });
      if (sent) {
        deliveryChannel = "email";
      } else {
        const fallbackSent = await notifyOwner({
          title: email.subject,
          content: [
            `Estado: ${result.status}`,
            `Puntaje: ${result.score}/100`,
            `Revisión: ${result.checkedAt}`,
            result.issues.length
              ? `Hallazgos: ${result.issues.map(issue => issue.message).join(" | ")}`
              : "Hallazgos: ninguno",
            `Sitio: ${result.baseUrl}`,
          ].join("\n"),
        });
        if (!fallbackSent) throw new Error(`No se pudo entregar el reporte de monitoreo (${emailType})`);
        deliveryChannel = "owner-notification";
      }

      if (emailType === "weekly") lastReportedAt = now;
      if (emailType === "alert") {
        lastAlertedFingerprint = result.fingerprint;
        lastAlertedAt = now;
      }
      if (emailType === "recovery") {
        lastAlertedFingerprint = null;
        lastAlertedAt = now;
      }
    }

    await upsertSiteMonitorStatus({
      scope: MONITOR_SCOPE,
      status: result.status,
      fingerprint: result.fingerprint,
      lastAlertedFingerprint,
      score: result.score,
      details: JSON.stringify(result),
      lastCheckedAt: now,
      lastAlertedAt,
      lastReportedAt,
    });

    return res.json({ ok: true, mode, emailType, deliveryChannel, result });
  } catch (error) {
    console.error(`[SiteMonitor] ${mode} audit failed:`, error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : "Error desconocido del monitor",
      stack: error instanceof Error ? error.stack : undefined,
      context: { url: req.originalUrl },
      timestamp: new Date().toISOString(),
    });
  }
}

export const siteHealthHandler = (req: Request, res: Response) => handleAudit(req, res, "health");
export const siteSeoReportHandler = (req: Request, res: Response) => handleAudit(req, res, "weekly");
