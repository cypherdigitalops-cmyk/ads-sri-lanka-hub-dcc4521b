import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CATEGORIES, titleCase } from "@/data/site";
import { SERVICE_CATALOG } from "@/data/service-catalog";

export function HomeServiceDirectory() {
  return (
    <section className="border-y border-border bg-secondary/20" aria-labelledby="all-home-services">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="all-home-services" className="text-2xl font-bold sm:text-3xl">All advertising services</h2>
            <p className="mt-2 text-sm text-muted-foreground">{SERVICE_CATALOG.length} services across {CATEGORIES.length} categories</p>
          </div>
          <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">Full service directory <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-7 divide-y divide-border">
          {CATEGORIES.map((category) => (
            <details key={category.slug} className="py-4">
              <summary className="cursor-pointer text-base font-semibold">{category.title} <span className="ml-2 text-sm font-normal text-muted-foreground">({category.services.length})</span></summary>
              <div className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                <Link to={`/${category.slug}` as never} className="text-sm font-semibold text-primary">{category.title} overview</Link>
                {category.services.map((service) => (
                  <Link key={service.slug} to={`/${service.slug}` as never} className="text-sm text-foreground hover:text-primary hover:underline">{titleCase(service.keyword).replace(" Sri Lanka", "")}{service.slug === "photography-sri-lanka" ? " / Product Shoots" : ""}</Link>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}