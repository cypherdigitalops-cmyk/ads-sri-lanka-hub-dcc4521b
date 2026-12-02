import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/data/site";
import { SERVICE_BRIEF_PAGE_MAP, type ServiceBriefPage as PageData } from "@/data/service-brief-pages";
import { Markdown } from "./BriefBlogPost";
import { CTASection } from "./CTASection";
import { CypherEventsContextLink } from "./CypherEventsContextLink";

const GROUPS: Record<string, string> = {
  "/sign-board-sri-lanka": "Signage", "/name-board-sri-lanka": "Signage", "/digital-signage-sri-lanka": "Signage", "/office-name-plate-sri-lanka": "Signage",
  "/printing-shop-colombo": "Printing", "/rubber-stamp-sri-lanka": "Printing", "/feather-flag-sri-lanka": "Printing", "/corporate-stationery-printing-sri-lanka": "Printing", "/plan-printing-sri-lanka": "Printing", "/invitation-card-printing-sri-lanka": "Printing",
  "/laser-cutting-sri-lanka": "Cutting & Engraving", "/laser-engraving-sri-lanka": "Cutting & Engraving", "/cnc-cutting-sri-lanka": "Cutting & Engraving",
  "/medals-sri-lanka": "Gifts & Awards", "/keytag-printing-sri-lanka": "Gifts & Awards",
  "/exhibition-stand-builder-sri-lanka": "Events",
  "/sticker-design-sri-lanka": "Design",
  "/voice-over-sri-lanka": "Audio & Content", "/jingle-production-sri-lanka": "Audio & Content", "/copywriting-sri-lanka": "Audio & Content",
};

function pageFor(path: string): PageData {
  const page = SERVICE_BRIEF_PAGE_MAP[path];
  if (!page) throw new Error(`Unknown service page: ${path}`);
  return page;
}

const plainText = (value: string) => value.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();

export function serviceBriefHead(path: string) {
  const page = pageFor(path);
  const url = `${SITE.url}${path}`;
  const schemas = [
    {
      "@context": "https://schema.org", "@type": "Service", name: page.h1, description: page.description,
      provider: { "@type": "Organization", name: SITE.name, url: SITE.url },
      areaServed: { "@type": "Country", name: "Sri Lanka" }, url,
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE.url}/services` },
        { "@type": "ListItem", position: 3, name: page.h1, item: url },
      ],
    },
    {
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: page.faqs.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: plainText(faq.a) } })),
    },
  ];
  return {
    meta: [
      { title: page.title },
      { name: "description", content: page.description },
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: page.title },
      { name: "twitter:description", content: page.description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: schemas.map((schema) => ({ type: "application/ld+json", children: JSON.stringify(schema) })),
  };
}

export function ServiceBriefPage({ path }: { path: string }) {
  const page = pageFor(path);
  return (
    <>
      <section className="bg-[image:var(--gradient-hero)] px-4 py-12 text-primary-foreground sm:py-16">
        <div className="mx-auto max-w-4xl">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-primary-foreground/75">
            <Link to="/" className="hover:text-accent">Home</Link> <span>›</span>{" "}
            <Link to="/services" className="hover:text-accent">Services</Link> <span>›</span> <span>{page.h1}</span>
          </nav>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-accent">{GROUPS[path] ?? "Services"}</p>
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">{page.h1}</h1>
          <Link to="/get-quote" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-bold text-accent-foreground hover:opacity-90">
            Get a free quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
      <article className="mx-auto max-w-4xl px-4 py-10">
        <Markdown
          source={page.body}
          afterFirstParagraph={<CypherEventsContextLink path={path} className="my-4 leading-relaxed text-muted-foreground" />}
        />
        {page.faqs.length > 0 && (
          <section aria-labelledby="service-faq-title" className="mt-12">
            <h2 id="service-faq-title" className="text-2xl font-bold text-foreground">Frequently asked questions</h2>
            <div className="mt-5 divide-y divide-border rounded-xl border border-border">
              {page.faqs.map((faq) => (
                <details key={faq.q} className="group p-4">
                  <summary className="cursor-pointer list-none font-semibold text-foreground">{faq.q}</summary>
                  <Markdown source={faq.a} />
                </details>
              ))}
            </div>
          </section>
        )}
        <div className="mt-10 text-center">
          <Link to="/get-quote" className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-bold text-primary-foreground hover:opacity-90">
            Get a free quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </article>
      <CTASection service={page.h1} />
    </>
  );
}
