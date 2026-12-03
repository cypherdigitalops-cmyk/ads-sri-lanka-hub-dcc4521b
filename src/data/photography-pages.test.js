import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { PHOTOGRAPHY_PAGES } from "./photography-pages";
import { SERVICE_BRIEF_PAGE_MAP } from "./service-brief-pages";

const routeExists = (p) => existsSync(`src/routes${p}.tsx`) || existsSync(`src/routes${p}/index.tsx`);
const linksIn = (t) => [...t.matchAll(/\]\((\/[^)#?]*)\)/g)].map((m) => m[1]);

describe("photography pages", () => {
  it("has 14 unique pages with routes, FAQs and no prices or placeholders", () => {
    expect(new Set(PHOTOGRAPHY_PAGES.map((p) => p.path)).size).toBe(14);
    for (const p of PHOTOGRAPHY_PAGES) {
      expect(routeExists(p.path), p.path).toBe(true);
      expect(SERVICE_BRIEF_PAGE_MAP[p.path]).toBeDefined();
      expect(p.faqs.length).toBeGreaterThan(0);
      expect(/\bRs\.?\s?\d|\[(add|confirm|check)/.test(p.body), p.path).toBe(false);
      for (const l of linksIn(p.body)) expect(routeExists(l), `${p.path} -> ${l}`).toBe(true);
    }
  });
});
