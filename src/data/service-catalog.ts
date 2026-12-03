import { CATEGORIES, type Category, titleCase } from "./site";

export type CatalogService = {
  slug: string;
  keyword: string;
  title: string;
  category: Category;
  aliases: string[];
};

const ALIASES: Record<string, string[]> = {
  "photography-sri-lanka": ["product shoots", "product shoot", "product photography", "photoshoot", "photo shoot", "food photography", "fashion photography"],
  "flyer-printing-sri-lanka": ["leaflet printing"],
  "email-sms-marketing-sri-lanka": ["email marketing", "whatsapp campaigns"],
};

export const SERVICE_CATALOG: CatalogService[] = CATEGORIES.flatMap((category) => [
  { slug: category.slug, keyword: category.hubKeyword },
  ...category.services,
]).filter((service, index, services) => services.findIndex((other) => other.slug === service.slug) === index)
  .map((service) => {
    const category = CATEGORIES.find((candidate) => candidate.slug === service.slug || candidate.services.some((item) => item.slug === service.slug));
    if (!category) return null;
    return {
      ...service,
      title: titleCase(service.keyword),
      category,
      aliases: ALIASES[service.slug] ?? [],
    };
  }).filter((service): service is CatalogService => service !== null);

const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

export function searchServices(query: string): CatalogService[] {
  const words = normalize(query).split(" ").filter(Boolean);
  if (!words.length) return SERVICE_CATALOG;
  return SERVICE_CATALOG.filter((service) => {
    const text = normalize([service.title, service.slug, service.category.title, ...service.aliases].join(" "));
    return words.every((word) => text.includes(word));
  });
}

export function serviceCategoriesForSearch(query: string): Category[] {
  if (!normalize(query)) return CATEGORIES;
  const matches = new Set(searchServices(query).map((service) => service.slug));
  return CATEGORIES.map((category) => ({
    ...category,
    services: category.services.filter((service) => matches.has(service.slug)),
    blog: category.blog.filter((guide) => normalize(query).split(" ").every((word) => normalize(guide.keyword).includes(word))),
  })).filter((category) => matches.has(category.slug) || category.services.length > 0 || category.blog.length > 0);
}