import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import baseline from "./fixtures/redesign-content-baseline.json";
import { contentLiterals, missingContent } from "../scripts/redesign-content.mjs";

const root = resolve(import.meta.dirname, "..");
const read = (file: string) => readFileSync(resolve(root, file), "utf8");
const servicePaths = [
  "/migratorio-uscis", "/extranjeria-espana", "/consulado-cubano",
  "/taxes", "/mociones-pro-se", "/notary-public", "/traduccion-certificada",
];

describe("rediseño: contenido protegido", () => {
  for (const [name, previous] of Object.entries(baseline.pages)) {
    it(`conserva todos los textos originales de ${name}`, () => {
      const current = contentLiterals(read(`client/src/pages/${name}`), name);
      expect(missingContent(previous, current)).toEqual([]);
    });
  }
  for (const [file, hash] of Object.entries(baseline.protected)) {
    it(`mantiene intacto ${file}`, () => {
      const current = createHash("sha256").update(readFileSync(resolve(root, file))).digest("hex");
      expect(current).toBe(hash);
    });
  }
  it("conserva los textos originales del pie y sus avisos legales", () => {
    expect(missingContent(baseline.footer, contentLiterals(read("client/src/components/Footer.tsx"), "Footer.tsx"))).toEqual([]);
  });
  it("conserva el contenido del antiguo inicio en módulos y páginas secundarias", () => {
    const sources = ["Home.tsx", ...Object.keys(baseline.pages)].flatMap(name => contentLiterals(read(`client/src/pages/${name}`), name));
    sources.push(...contentLiterals(read("client/src/components/HomeSupportingContent.tsx")));
    sources.push(...contentLiterals(read("client/src/components/CTASection.tsx")));
    // La foto se retiró del Home por el nuevo diseño; permanece en Sobre mí con su alt original de esa página.
    const retained = baseline.home.filter(value => value !== "Yani — Profesional de servicios migratorios");
    expect(missingContent(retained, sources)).toEqual([]);
  });
  it("mantiene montados y accesibles los bloques reubicados", () => {
    const about = read("client/src/pages/SobreMi.tsx");
    ["HomeOriginalIntroduction", "HomeValues", "ClientsCounterSection", "HomeOriginalContactCTA"].forEach(name => expect(about).toContain(`<${name} />`));
    expect(read("client/src/pages/Privacy.tsx")).toContain("<ConfidentialitySection />");
    expect(read("client/src/pages/Testimonios.tsx")).toContain("<HomeReviewSummary />");
    expect(read("client/src/pages/FAQ.tsx")).toContain("<HomeFAQIntro />");
  });
});

describe("rediseño: navegación y marca", () => {
  it("mantiene los siete servicios en el catálogo y menú", () => {
    const catalogue = read("client/src/pages/Servicios.tsx");
    const header = read("client/src/components/Header.tsx");
    servicePaths.forEach(path => {
      expect(catalogue).toContain(path);
      expect(header).toContain(path);
    });
  });
  it("mantiene las rutas del blog sin exponerlo en la navegación", () => {
    const app = read("client/src/App.tsx");
    expect(app).toContain('path="/blog"');
    expect(app).toContain('path="/blog/:id"');
    expect(read("client/src/components/Header.tsx")).not.toMatch(/(?:href|url):\s*["']\/blog["']/);
  });
  it("ofrece una página interna propia de Servicios Migratorios", () => {
    const app = read("client/src/App.tsx");
    const home = read("client/src/pages/Home.tsx");
    expect(app).toContain('path="/servicios-migratorios"');
    expect(home).toContain('href="/servicios-migratorios"');
    expect(home).not.toMatch(/href=["']https:\/\/[^"']*uscis/);
  });
  it("enlaza la compañía hermana y conserva el logo original", () => {
    expect(read("client/src/pages/Home.tsx")).toContain("https://www.digitalyani.com");
    ["Header", "Footer"].forEach(name => {
      const source = read(`client/src/components/${name}.tsx`);
      expect(source).toContain("/manus-storage/yani-logo_5cfe67f9.png");
      expect(source).not.toContain("brightness-0 invert");
    });
  });
  it("mantiene el azul actual y ofrece reducción de movimiento", () => {
    const css = read("client/src/index.css");
    expect(css).toContain("--brand-blue: #001A5E");
    expect(css).toContain("Plus Jakarta Sans");
    expect(css).toContain("prefers-reduced-motion: reduce");
    expect(css).not.toContain(".group:hover {\n  animation: float");
  });
});
