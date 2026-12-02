import { describe, expect, it } from "vitest";
import { readdirSync, existsSync } from "node:fs";
import { SERVICE_BRIEF_PAGES } from "./service-brief-pages";
import { BRIEF_EXISTING_LINKS } from "./brief-existing-links";

const PH = /(\[|&#91;)(add|confirm|check)/i;
const routeExists = (path) => {
  const base = `src/routes${path}`;
  return existsSync(`${base}.tsx`) || existsSync(`${base}/index.tsx`) || (path === "/" && existsSync("src/routes/index.tsx"));
};
const linksIn = (text) => [...text.matchAll(/\]\((\/[^)#?]*)\)/g)].map((m) => m[1]);

describe("service brief pages", () => {
  it("has 20 unique pages with FAQs", () => {
    expect(SERVICE_BRIEF_PAGES).toHaveLength(20);
    expect(new Set(SERVICE_BRIEF_PAGES.map((p) => p.path)).size).toBe(20);
    for (const p of SERVICE_BRIEF_PAGES) expect(p.faqs.length).toBeGreaterThan(0);
  });
  it("leaves no placeholder text", () => {
    for (const p of SERVICE_BRIEF_PAGES) {
      expect(PH.test(p.body)).toBe(false);
      for (const f of p.faqs) expect(PH.test(f.a)).toBe(false);
    }
  });
  it("every internal link on the new pages resolves", () => {
    for (const p of SERVICE_BRIEF_PAGES) {
      expect(routeExists(p.path)).toBe(true);
      for (const l of [...linksIn(p.body), ...p.faqs.flatMap((f) => linksIn(f.a))]) expect(routeExists(l), `${p.path} -> ${l}`).toBe(true);
    }
  });
  it("every added sentence sits on an existing page and points to existing pages", () => {
    for (const [page, sentence] of Object.entries(BRIEF_EXISTING_LINKS)) {
      expect(routeExists(page), page).toBe(true);
      expect(PH.test(sentence.replace(/\\/g, "")), page).toBe(false);
      for (const l of linksIn(sentence)) expect(routeExists(l), `${page} -> ${l}`).toBe(true);
    }
  });
});
