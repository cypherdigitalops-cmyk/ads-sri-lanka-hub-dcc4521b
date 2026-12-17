import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { SOCIAL_CLUSTER, SOCIAL_CLUSTER_GROUPS, SOCIAL_HUB_PATH } from "./social-media-cluster-content";
import { getDigitalGuide } from "./digital-marketing-content";
import { getBriefExistingLink } from "./brief-existing-links";
import { BRIEF_POSTS } from "./cypher-blog-posts";

const routeExists = (p) => existsSync(`src/routes${p}.tsx`);
const linksIn = (t) => [...t.matchAll(/\]\((\/[^)#?]*)\)/g)].map((m) => m[1]);
const pages = Object.values(SOCIAL_CLUSTER);
const children = pages.filter((p) => p.path !== SOCIAL_HUB_PATH);
const KPI = "/blog/social-media-marketing-kpis-sri-lanka";
const words = (t) => t.replace(/\]\([^)]*\)/g, " ").split(/\s+/).filter(Boolean).length;

describe("social media marketing cluster", () => {
  it("keeps all 31 pages: 30 with added content plus the KPIs article", () => {
    expect(pages).toHaveLength(30);
    for (const p of pages) expect(routeExists(p.path), p.path).toBe(true);
    expect(routeExists(KPI)).toBe(true);
  });

  it("gives every page a unique title and description", () => {
    const titles = [...pages.map((p) => p.title), BRIEF_POSTS["social-media-marketing-kpis-sri-lanka"].title];
    const descriptions = [...pages.map((p) => p.description), BRIEF_POSTS["social-media-marketing-kpis-sri-lanka"].description];
    expect(new Set(titles).size).toBe(31);
    expect(new Set(descriptions).size).toBe(31);
    for (const p of pages) {
      expect(p.title.length, p.path).toBeGreaterThan(20);
      expect(p.title).not.toMatch(/Services & Planning Guide|Practical Business Guide/);
      expect(p.description.length, p.path).toBeGreaterThan(110);
    }
  });

  it("adds substantial content and FAQs on top of the existing guide", () => {
    for (const p of pages) {
      const added = words(JSON.stringify(p.sections)) + words(p.faqs.map((f) => `${f.q} ${f.a}`).join(" "));
      expect(added, p.path).toBeGreaterThanOrEqual(p.path === SOCIAL_HUB_PATH ? 800 : 300);
      expect(p.faqs.length, p.path).toBeGreaterThanOrEqual(2);
      const guide = getDigitalGuide(p.path);
      if (guide) {
        expect(guide.faqs.length, p.path).toBeGreaterThanOrEqual(8);
        expect(guide.sections.length, p.path).toBe(5);
        expect(guide.title).toBe(p.title);
      }
    }
  });

  it("links every child page to the hub and the hub to every child page", () => {
    for (const p of children) expect(p.hubLink ?? "", p.path).toContain(`](${SOCIAL_HUB_PATH})`);
    expect(getBriefExistingLink(KPI)).toContain(`](${SOCIAL_HUB_PATH})`);
    const hubTargets = new Set(SOCIAL_CLUSTER_GROUPS.flatMap((g) => g.links.map((l) => l.href)));
    for (const p of children) expect(hubTargets.has(p.path), p.path).toBe(true);
    expect(hubTargets.has(KPI)).toBe(true);
    expect(hubTargets.size).toBe(30);
  });

  it("uses only links that resolve, with no prices or placeholders", () => {
    for (const p of pages) {
      const text = JSON.stringify(p);
      for (const l of linksIn(text)) expect(routeExists(l), `${p.path} -> ${l}`).toBe(true);
      expect(/\bRs\.?\s?\d|LKR|\[(add|confirm|check)/i.test(text), p.path).toBe(false);
    }
    for (const g of SOCIAL_CLUSTER_GROUPS) for (const l of g.links) expect(routeExists(l.href), l.href).toBe(true);
  });
});
