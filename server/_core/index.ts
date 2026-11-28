import express from "express";
import { createServer } from "http";
import net from "net";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { registerStorageProxy } from "./storageProxy";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";
import { appointmentRemindersHandler } from "../scheduled/reminders";
import { siteHealthHandler, siteSeoReportHandler } from "../scheduled/siteMonitoring";
import { handleStripeWebhook } from "./stripeWebhook";
import { stripe } from "./stripe";
import { signingRedirectHandler } from "../signingRedirect";

function isPortAvailable(port: number): Promise<boolean> {
  return new Promise(resolve => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}

async function findAvailablePort(startPort: number = 3000): Promise<number> {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}

async function startServer() {
  const app = express();
  const server = createServer(app);
  
  // Stripe webhook (must use raw body BEFORE express.json())
  app.post(
    "/api/stripe/webhook",
    express.raw({ type: "application/json" }),
    async (req, res) => {
      const sig = req.headers["stripe-signature"] as string;
      const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

      if (!webhookSecret) {
        console.error("[Webhook] STRIPE_WEBHOOK_SECRET not configured");
        return res.status(400).json({ error: "Webhook secret not configured" });
      }

      try {
        const event = stripe.webhooks.constructEvent(
          req.body,
          sig,
          webhookSecret
        );

        const result = await handleStripeWebhook(event);
        res.json(result);
      } catch (error) {
        console.error("[Webhook] Error:", error);
        res.status(400).json({ error: "Webhook error" });
      }
    }
  );
  
  // Configure body parser with larger size limit for file uploads
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));
  
  // Keep HTML fresh while allowing the CDN to revalidate briefly.
  // Fingerprinted assets receive long-lived immutable caching in serveStatic().
  app.use((req, res, next) => {
    if (!req.path.startsWith('/firma') && (req.path.endsWith('.html') || req.path === '/' || !req.path.includes('.'))) {
      res.set('Cache-Control', 'public, max-age=0, must-revalidate');
      res.set('CDN-Cache-Control', 'public, max-age=300, stale-while-revalidate=86400');
    }
    next();
  });

  app.use(/^\/firma(?:\/|$)/, (_req, res, next) => {
    res.set('Cache-Control', 'no-store, private, max-age=0');
    res.set('CDN-Cache-Control', 'no-store');
    res.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    res.set('Referrer-Policy', 'no-referrer');
    next();
  });
  
  registerStorageProxy(app);
  registerOAuthRoutes(app);

  app.post("/api/scheduled/site-health", siteHealthHandler);
  app.post("/api/scheduled/site-seo-report", siteSeoReportHandler);
  app.get("/api/signing/redirect/:ticket", signingRedirectHandler);

  // Sitemap.xml dinámico para SEO y Google Search Console
  app.get("/sitemap.xml", (req, res) => {
    const baseUrl = "https://yaniproservices.com";
    const now = new Date().toISOString().split("T")[0];

    const staticPages = [
      { url: "/", priority: "1.0", changefreq: "weekly" },
      { url: "/servicios", priority: "0.9", changefreq: "monthly" },
      { url: "/migratorio-uscis", priority: "0.9", changefreq: "monthly" },
      { url: "/extranjeria-espana", priority: "0.8", changefreq: "monthly" },
      { url: "/consulado-cubano", priority: "0.8", changefreq: "monthly" },
      { url: "/taxes", priority: "0.8", changefreq: "monthly" },
      { url: "/mociones-pro-se", priority: "0.8", changefreq: "monthly" },
      { url: "/sobre-mi", priority: "0.7", changefreq: "monthly" },
      { url: "/testimonios", priority: "0.7", changefreq: "weekly" },
      { url: "/faq", priority: "0.7", changefreq: "monthly" },
      { url: "/blog", priority: "0.8", changefreq: "weekly" },
      { url: "/contacto", priority: "0.7", changefreq: "monthly" },
      { url: "/consulta-pagada", priority: "0.8", changefreq: "monthly" },
      { url: "/notary-public", priority: "0.8", changefreq: "monthly" },
      { url: "/traduccion-certificada", priority: "0.8", changefreq: "monthly" },
      { url: "/terminos-de-uso", priority: "0.3", changefreq: "yearly" },
      { url: "/privacidad", priority: "0.3", changefreq: "yearly" },
    ];

    const blogPostIds = [
      "errores-i485-rechazo",
      "green-card-tiempo-espera-real",
      "i-130-tiempo-espera-por-pais",
      "pro-se-cuando-funciona",
      "pasaporte-cubano-tiempo-real",
      "tramites-consulado-cubano",
      "notarizacion-poder-cuba",
      "visado-espana-requisitos",
      "feie-impuestos-extranjero",
      "deducciones-fiscales-trabajadores",
      "apostilla-guia-completa",
      "apostilla-o-legalizacion-cual",
      "diferencia-notarizacion-apostilla",
      "errores-comunes-formulario-i485",
      "guia-impuestos-residentes-extranjero",
      "traduccion-notarizada-uscis",
    ];

    const urls = [
      ...staticPages.map(
        (p) =>
          `  <url>\n    <loc>${baseUrl}${p.url}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n  </url>`
      ),
      ...blogPostIds.map(
        (id) =>
          `  <url>\n    <loc>${baseUrl}/blog/${id}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>`
      ),
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`;

    res.set("Content-Type", "application/xml");
    res.set("Cache-Control", "public, max-age=3600");
    res.send(xml);
  });

  // robots.txt
  app.get("/robots.txt", (req, res) => {
    const robotsTxt = `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api\nSitemap: https://yaniproservices.com/sitemap.xml`;
    res.set("Content-Type", "text/plain");
    res.send(robotsTxt);
  });
  
  // Scheduled handlers (must be before tRPC and Vite fallthrough)
  app.post("/api/scheduled/appointment-reminders", appointmentRemindersHandler);

  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );

  // In development, use Vite for HMR; in production, serve static files
  if (process.env.NODE_ENV !== "production") {
    await setupVite(app, server);
  }
  serveStatic(app);

  const port = await findAvailablePort();
  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
