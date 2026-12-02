import { CheckCircle2, MessageCircle, Phone, Star } from "lucide-react";
import {
  LEAFLET_PACKAGES, LEAFLET_PACKAGE_PHONE, LEAFLET_PACKAGE_PHONE_DISPLAY, LEAFLET_PACKAGE_WA, LEAFLET_RATE,
} from "@/data/leaflet-btl-packages";

const wa = (text: string) => `https://wa.me/${LEAFLET_PACKAGE_WA}?text=${encodeURIComponent(text)}`;

export function LeafletBtlPackages() {
  return (
    <section id="leaflet-packages" className="bg-muted/40 py-14">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our BTL leaflet campaign packages</h2>
          <p className="mt-3 text-muted-foreground">Choose the package that suits your campaign, or ask us to build a custom plan.</p>
        </div>

        <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-primary/30 bg-card p-6 text-center shadow-sm">
          <p className="text-lg font-semibold text-foreground">{LEAFLET_RATE.headline}</p>
          <p className="mt-2 text-sm text-muted-foreground">{LEAFLET_RATE.note}</p>
          <a href={wa("Hi, I'd like a quick quote for a leaflet distribution campaign.")} target="_blank" rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90">
            <MessageCircle className="h-4 w-4" /> For a quick quote, WhatsApp us on {LEAFLET_PACKAGE_PHONE_DISPLAY}
          </a>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3 md:items-stretch">
          {LEAFLET_PACKAGES.map((p) => (
            <article key={p.name}
              className={`relative flex flex-col rounded-2xl border bg-card p-6 shadow-sm ${p.popular ? "border-primary ring-2 ring-primary md:-translate-y-3 md:shadow-lg" : "border-border"}`}>
              {p.popular ? (
                <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  <Star className="h-3 w-3" /> Most Popular
                </span>
              ) : null}
              <h3 className="text-xl font-bold text-foreground">{p.name}</h3>
              <ul className="mt-4 flex-1 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm text-foreground/90">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span className="min-w-0">{f}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm font-medium text-muted-foreground">Price: Contact us for rates. WhatsApp {LEAFLET_PACKAGE_PHONE_DISPLAY}</p>
              <a href={wa(`Hi, I'm interested in the ${p.name.replace(/^Package \d: /, "")} for leaflet distribution. Please send me the rates.`)}
                target="_blank" rel="noopener noreferrer"
                className={`mt-4 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold ${p.popular ? "bg-primary text-primary-foreground hover:opacity-90" : "border border-primary text-primary hover:bg-primary hover:text-primary-foreground"}`}>
                <MessageCircle className="h-4 w-4" /> {p.button}
              </a>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-3xl text-center">
          <p className="italic text-muted-foreground">All packages can be customised. Need more promoters, more days or a different area? Just tell us what you need.</p>
          <a href={`tel:${LEAFLET_PACKAGE_PHONE}`}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground hover:border-primary">
            <Phone className="h-4 w-4" /> Call {LEAFLET_PACKAGE_PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
