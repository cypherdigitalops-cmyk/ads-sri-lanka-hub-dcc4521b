import { describe, expect, it } from "vitest";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { SERVICE_CATALOG, searchServices, serviceCategoriesForSearch } from "./service-catalog";
import { CATEGORIES } from "./site";

describe("complete service discovery", () => {
  it("includes every category and listed service once", () => {
    const expected = new Set(CATEGORIES.flatMap((category) => [category.slug, ...category.services.map((service) => service.slug)]));
    expect(SERVICE_CATALOG.map((service) => service.slug).sort()).toEqual([...expected].sort());
    for (const service of SERVICE_CATALOG) expect(existsSync(`src/routes/${service.slug}.tsx`), service.slug).toBe(true);
  });
  it("finds product shoots through the existing photography service", () => {
    expect(searchServices("product shoots").map((service) => service.slug)).toContain("photography-sri-lanka");
    expect(serviceCategoriesForSearch("product shoots").flatMap((category) => category.services.map((service) => service.slug))).toContain("photography-sri-lanka");
  });
  it("includes all standalone service routes, excluding cost guides and redirects", () => {
    const slugs = new Set(SERVICE_CATALOG.map((service) => service.slug));
    for (const file of readdirSync("src/routes")) {
      if (!/(sri-lanka|colombo)\.tsx$/.test(file) || /(-cost-|seo-pricing)/.test(file)) continue;
      if (readFileSync(`src/routes/${file}`, "utf8").includes("throw redirect")) continue;
      expect(slugs.has(file.replace(/\.tsx$/, "")), file).toBe(true);
    }
  });
  it("matches reordered words, whitespace and category searches", () => {
    expect(searchServices("  design logo ").map((service) => service.slug)).toContain("logo-design-sri-lanka");
    expect(searchServices("Printing Services").map((service) => service.slug)).toContain("flyer-printing-sri-lanka");
    expect(searchServices("no-such-service-xyz")).toEqual([]);
  });
});