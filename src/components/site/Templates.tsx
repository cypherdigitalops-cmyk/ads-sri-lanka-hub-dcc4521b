import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Phone, Sparkles, Target, TrendingUp, Users, Building2, GraduationCap, Mic2, PartyPopper, Presentation, Heart, Image as ImageIcon, Sticker, Layout, Car, Square, ScrollText, Tag, MessageCircle, Send, Zap, Clock } from "lucide-react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { CTASection, InlineInquiryForm, MidContentWhatsAppCTA, PrintingPowerCTA } from "./CTASection";
import { openQuoteModal } from "./QuoteModal";
import { RELATED_CATEGORIES, SITE, titleCase, type Category } from "@/data/site";
import { useSiteContact } from "@/lib/site-contact";
import { splitBlocksAtHeading } from "@/lib/long-form-split";
import heroImg from "@/assets/hero-advertising.jpg";
import {
  buildBlogArticle,
  buildCategoryLongForm,
  buildServiceLongForm,
  faqJsonLd,
  type Block,
  type FAQ,
} from "@/data/content-engine";
import { getPageFaqs } from "@/data/page-faqs";
import { getPrintingServiceContent } from "@/data/printing-service-content";
import { getServiceUniqueContent } from "@/data/service-unique-content";
import { getPrintingH1Override } from "@/data/printing-h1-overrides";
import { ROLL_UP_BANNER_EXTRA, ROLL_UP_BANNER_EXTRA_FAQS } from "@/data/roll-up-banner-extra-content";
import { LED_SIGN_BOARD_EXTRA, LED_SIGN_BOARD_EXTRA_FAQS } from "@/data/led-sign-board-extra-content";
import { BANNER_PRINTING_EXTRA, BANNER_PRINTING_EXTRA_FAQS } from "@/data/banner-printing-extra-content";
import { WINDOW_STICKER_EXTRA, WINDOW_STICKER_EXTRA_FAQS } from "@/data/window-sticker-extra-content";
import { EMBOSSED_PRINTING_EXTRA, EMBOSSED_PRINTING_EXTRA_FAQS } from "@/data/embossed-printing-extra-content";
import { LED_SCREEN_RENTAL_EXTRA, LED_SCREEN_RENTAL_EXTRA_FAQS } from "@/data/led-screen-rental-extra-content";
import { CORPORATE_GIFTING_EXTRA, CORPORATE_GIFTING_EXTRA_FAQS } from "@/data/corporate-gifting-extra-content";
import { PRINTING_HUB_EXTRA, PRINTING_HUB_EXTRA_FAQS } from "@/data/printing-services-hub-extra-content";
import { ANNUAL_REPORT_PRINTING_EXTRA, ANNUAL_REPORT_PRINTING_EXTRA_FAQS } from "@/data/annual-report-printing-extra-content";
import { WRISTBAND_EXTRA, WRISTBAND_EXTRA_FAQS } from "@/data/wristband-extra-content";
import { PEN_PRINTING_EXTRA, PEN_PRINTING_EXTRA_FAQS } from "@/data/pen-printing-extra-content";
import { BACKDROP_PRINTING_EXTRA, BACKDROP_PRINTING_EXTRA_FAQS } from "@/data/backdrop-printing-extra-content";
import { MUG_PRINTING_EXTRA, MUG_PRINTING_EXTRA_FAQS } from "@/data/mug-printing-extra-content";
import { ATL_EXTRA, ATL_EXTRA_FAQS } from "@/data/atl-advertising-extra-content";
import { TODAY_MODIFIED, getCrossLinksExcluding } from "@/data/today-cross-links";
import { HubConversionBadge } from "@/components/site/HubConversionBadge";
import { getDigitalGuide } from "@/data/digital-marketing-content";
import { DigitalMarketingGuide } from "./DigitalMarketingGuide";
import { CypherEventsContextLink } from "./CypherEventsContextLink";
import { BriefExistingLink } from "./BriefExistingLink";

/**
 * Linkify variants of the brand keyword to the homepage.
 * Matches: "advertising in sri lanka", "advertising sri lanka",
 * "sri lanka advertising" (case-insensitive). Only the FIRST match
 * encountered during a page render becomes a link — one keyword per page.
 */
let __adLinkUsed = false;
let __ledLinkUsed = false;
let __currentSlug = "";
function resetHomeAnchor(currentSlug = "") {
  __adLinkUsed = false;
  __ledLinkUsed = false;
  __currentSlug = currentSlug;
}

const LED_TARGET_SLUG = "led-screen-rental-sri-lanka";
const LED_REGEX = /(led\s+screen\s+(?:rentals?|hires?|on\s+rent)|(?:rent|hire|rents|hires|renting|hiring)\s+(?:an?\s+|the\s+)?led\s+screens?|led\s+video\s+wall\s+(?:rentals?|hires?))/i;

function linkifyLedRental(text: string): React.ReactNode {
  if (!text || __ledLinkUsed || __currentSlug === LED_TARGET_SLUG) return text;
  const m = LED_REGEX.exec(text);
  if (!m) return text;
  __ledLinkUsed = true;
  const before = text.slice(0, m.index);
  const after = text.slice(m.index + m[0].length);
  return [
    before,
    <Link
      key={`led-${m.index}`}
      to={`/${LED_TARGET_SLUG}` as never}
      className="text-primary underline-offset-2 hover:underline"
    >
      {m[0]}
    </Link>,
    after,
  ];
}

function applyLinks(text: string): React.ReactNode {
  const extra = linkifyExtra(text);
  if (typeof extra !== "string") {
    return (extra as React.ReactNode[]).map((n, i) =>
      typeof n === "string" ? <span key={`e${i}`}>{applyLinksInner(n)}</span> : n,
    );
  }
  return applyLinksInner(extra);
}
function applyLinksInner(text: string): React.ReactNode {
  const led = linkifyLedRental(text);
  if (typeof led === "string") return linkifyAdSL(led);
  // led replaced part of text; linkifyAdSL only on the unlinked string segments
  if (Array.isArray(led)) {
    return led.map((node, i) =>
      typeof node === "string" ? <span key={`s${i}`}>{linkifyAdSL(node)}</span> : node,
    );
  }
  return led;
}

type ExtraLink = { href: string; label: string; anchor?: string };
let __extraLinks: ExtraLink[] = [];
const __extraUsed = new Set<string>();
function setExtraLinks(links: ExtraLink[]) {
  __extraLinks = links.filter((l) => l.anchor);
  __extraUsed.clear();
}
function escapeRe(s: string) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
function linkifyExtra(text: string): React.ReactNode {
  if (!text || !__extraLinks.length) return text;
  for (let i = 0; i < __extraLinks.length; i++) {
    const l = __extraLinks[i];
    const key = `${i}:${l.anchor}:${l.href}`;
    if (__extraUsed.has(key)) continue;
    const re = new RegExp(`(${escapeRe(l.anchor!).replace(/\\ /g, "\\s+")})`, "i");
    const m = re.exec(text);
    if (!m) continue;
    __extraUsed.add(key);
    const before = text.slice(0, m.index);
    const after = text.slice(m.index + m[0].length);
    const isExternal = /^https?:\/\//i.test(l.href);
    const linkNode = isExternal ? (
      <a key={`ex-${l.href}-${m.index}`} href={l.href} target="_blank" rel="noopener" className="text-primary underline-offset-2 hover:underline">
        {m[0]}
      </a>
    ) : (
      <Link key={`ex-${l.href}-${m.index}`} to={l.href as never} className="text-primary underline-offset-2 hover:underline">
        {m[0]}
      </Link>
    );
    // Recurse on the remaining "after" segment so multiple extras can link in same paragraph
    const tail = linkifyExtra(after);
    const tailNodes = typeof tail === "string" ? [tail] : (tail as React.ReactNode[]);
    return [before, linkNode, ...tailNodes];
  }
  return text;
}
function linkifyAdSL(text: string): React.ReactNode {
  if (!text) return text;
  const re = /(advertising\s+in\s+sri\s+lanka|advertising\s+sri\s+lanka|sri\s+lanka\s+advertising)/gi;
  if (__adLinkUsed || !re.test(text)) return text;
  re.lastIndex = 0;
  const parts: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (__adLinkUsed) break;
    parts.push(text.slice(last, m.index));
    parts.push(
      <Link
        key={m.index}
        to="/"
        className="text-primary underline-offset-2 hover:underline"
      >
        {m[0]}
      </Link>,
    );
    __adLinkUsed = true;
    last = m.index + m[0].length;
    break;
  }
  parts.push(text.slice(last));
  return parts;
}

function LongFormBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((b, i) => {
        if (b.type === "h2") return <h2 key={i} className="mt-8 text-2xl font-bold sm:text-3xl">{b.text}</h2>;
        if (b.type === "h3") return <h3 key={i} className="mt-6 text-xl font-semibold">{b.text}</h3>;
        if (b.type === "p") return <p key={i} className="text-muted-foreground leading-relaxed">{applyLinks(b.text)}</p>;
        if (b.type === "ul")
          return (
            <ul key={i} className="ml-5 list-disc space-y-2 text-muted-foreground">
              {b.items.map((it, j) => <li key={j}>{applyLinks(it)}</li>)}
            </ul>
          );
        if (b.type === "ol")
          return (
            <ol key={i} className="ml-5 list-decimal space-y-2 text-muted-foreground">
              {b.items.map((it, j) => <li key={j}>{applyLinks(it)}</li>)}
            </ol>
          );
        if (b.type === "table")
          return (
            <div key={i} className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-sm">
                <thead className="bg-secondary/60">
                  <tr>{b.head.map((h, j) => <th key={j} className="px-3 py-2 text-left font-semibold">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {b.rows.map((r, j) => (
                    <tr key={j} className="border-t border-border">
                      {r.map((c, k) => <td key={k} className="px-3 py-2 align-top text-muted-foreground">{applyLinks(c)}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        return null;
      })}
    </div>
  );
}

/**
 * Renders long-form printing content with a powerful WhatsApp CTA injected
 * at roughly the midpoint (between H2 sections) so engaged readers get a
 * second strong conversion prompt without disrupting reading flow.
 */
function PrintingExtraWithMidCTA({ blocks, service }: { blocks: Block[]; service: string }) {
  const h2Indices: number[] = [];
  blocks.forEach((b, i) => { if (b.type === "h2") h2Indices.push(i); });
  const splitAt = h2Indices.length >= 2
    ? h2Indices[Math.floor(h2Indices.length / 2)]
    : Math.floor(blocks.length / 2);
  const first = blocks.slice(0, splitAt);
  const rest = blocks.slice(splitAt);
  return (
    <>
      <section className="mx-auto max-w-3xl px-4 py-8">
        <LongFormBlocks blocks={first} />
      </section>
      <PrintingPowerCTA service={service} />
      <section className="mx-auto max-w-3xl px-4 py-8">
        <LongFormBlocks blocks={rest} />
      </section>
    </>
  );
}

function FaqList({ items }: { items: FAQ[] }) {
  if (!items.length) return null;
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <h2 className="text-2xl font-bold sm:text-3xl">Frequently asked questions</h2>
      <div className="mt-6 space-y-3">
        {items.map((f) => (
          <details key={f.q} className="group rounded-lg border border-border bg-card p-5">
            <summary className="cursor-pointer list-none font-semibold marker:hidden">{f.q}</summary>
            <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(items)) }}
      />
    </section>
  );
}

function RelatedCategories({ categorySlug }: { categorySlug: string }) {
  return _RelatedCategoriesImpl({ categorySlug });
}

/**
 * Keyword-rich internal anchor links pointing to other articles updated
 * in the same content refresh. Each modified page renders this block and
 * receives 12 inbound contextual links from the other modified pages.
 */
function TodayCrossLinks({ currentSlug }: { currentSlug: string }) {
  const isModified = TODAY_MODIFIED.some((l) => l.slug === currentSlug);
  if (!isModified) return null;
  const links = getCrossLinksExcluding(currentSlug);
  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <h2 className="text-2xl font-bold sm:text-3xl">Recommended reading — related guides</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Explore related printing &amp; advertising services in Sri Lanka. Every guide is written for Sri Lankan buyers with materials, sizes, lead times and ordering steps.
      </p>
      <ul className="mt-5 space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.slug} className="leading-relaxed">
            <span className="text-muted-foreground">{l.context} </span>
            <Link
              to={`/${l.slug}` as never}
              className="font-semibold text-primary underline-offset-2 hover:underline"
            >
              {l.anchor}
            </Link>
            <span className="text-muted-foreground">.</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function _RelatedCategoriesImpl({ categorySlug }: { categorySlug: string }) {
  const items = RELATED_CATEGORIES[categorySlug];
  if (!items || items.length === 0) return null;
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <h2 className="text-2xl font-bold sm:text-3xl">Explore related services</h2>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((r) => (
          <Link
            key={r.slug}
            to={`/${r.slug}` as never}
            className="rounded-lg border border-border bg-card p-4 hover:border-primary/40"
          >
            <div className="text-sm font-semibold">{titleCase(r.anchor)}</div>
            <div className="mt-1 text-xs text-muted-foreground">Learn more →</div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function Hero({ kicker, h1, intro, crumbs }: { kicker: string; h1: string; intro: string; crumbs: Crumb[] }) {
  const { phone, whatsapp } = useSiteContact();
  return (
    <section className="relative overflow-hidden text-primary-foreground">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImg})` }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-[image:var(--gradient-hero)] opacity-90" aria-hidden />
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-primary-glow/30 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:py-20">
        <div className="text-primary-foreground/80"><Breadcrumbs items={crumbs} /></div>
        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-1 text-xs font-medium text-accent">
          <Sparkles className="h-3.5 w-3.5" /> {kicker}
        </div>
        <h1 className="mt-4 max-w-4xl text-3xl font-bold leading-tight sm:text-5xl">{h1}</h1>
        <p className="mt-5 max-w-2xl text-base text-primary-foreground/85 sm:text-lg">{intro}</p>
        <CypherEventsContextLink className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg" />
        <BriefExistingLink className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg" />
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => openQuoteModal(kicker)}
            className="group relative inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-accent)] px-7 py-3.5 text-base font-bold text-accent-foreground shadow-2xl ring-2 ring-accent/40 transition hover:scale-[1.03]"
          >
            <span className="absolute -inset-0.5 -z-10 animate-pulse rounded-full bg-accent/50 blur-md" aria-hidden />
            <Send className="h-5 w-5" /> Get Free Quote <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </button>
          <a
            href={`${whatsapp}?text=${encodeURIComponent(`Hi, I'm interested in ${kicker}. Please share pricing and timelines.`)}`}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--whatsapp)] px-6 py-3.5 text-base font-bold text-[var(--whatsapp-foreground)] shadow-xl transition hover:scale-[1.03]"
          >
            <MessageCircle className="h-5 w-5" /> WhatsApp Us
          </a>
          <a href={`tel:${phone}`} className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 bg-primary-foreground/10 px-6 py-3.5 text-base font-semibold text-primary-foreground backdrop-blur transition hover:bg-primary-foreground/20">
            <Phone className="h-5 w-5" /> Call {phone}
          </a>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-primary-foreground/85">
          <span className="inline-flex items-center gap-1.5"><Zap className="h-3.5 w-3.5 text-accent" /> Free quote in 5 min</span>
          <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-accent" /> No obligation</span>
          <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-accent" /> Mon–Sat 9am–7pm</span>
        </div>
      </div>
    </section>
  );
}

/* ========== PRINTING TOP-OF-PAGE CATEGORY CARDS ========== */
const PRINTING_TOP_CATEGORIES: { slug: string; label: string; desc: string; icon: React.ReactNode }[] = [
  { slug: "banner-printing-sri-lanka", label: "Banner Printing", desc: "Flex, vinyl & fabric banners — any size, fast turnaround.", icon: <Layout className="h-5 w-5" /> },
  { slug: "sticker-printing-sri-lanka", label: "Sticker Printing", desc: "Vinyl, transparent, die-cut & label stickers.", icon: <Sticker className="h-5 w-5" /> },
  { slug: "backdrop-printing-sri-lanka", label: "Backdrop Printing", desc: "Event, stage & media wall backdrops.", icon: <ImageIcon className="h-5 w-5" /> },
  { slug: "vehicle-branding-sri-lanka", label: "Vehicle Branding", desc: "Full wraps, partial wraps, lettering & graphics.", icon: <Car className="h-5 w-5" /> },
  { slug: "acrylic-sign-board-sri-lanka", label: "Sign Boards", desc: "Acrylic, 3D letter, LED & lightbox sign boards.", icon: <Square className="h-5 w-5" /> },
  { slug: "roll-up-banner-printing-sri-lanka", label: "Roll-Up Banners", desc: "Pull-up stands, X-banners & retractable displays.", icon: <ScrollText className="h-5 w-5" /> },
  { slug: "exhibition-banner-printing-sri-lanka", label: "Exhibition Printing", desc: "Booth graphics, fabric walls, pop-up displays.", icon: <Tag className="h-5 w-5" /> },
];

function PrintingTopCategoryCards() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-10">
      <div className="text-center">
        <div className="text-xs font-bold uppercase tracking-widest text-accent">Most Requested</div>
        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Popular Printing Service Categories</h2>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PRINTING_TOP_CATEGORIES.map((c) => (
          <Link
            key={c.slug}
            to={`/${c.slug}` as never}
            className="group rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:border-primary/40"
          >
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[image:var(--gradient-hero)] text-primary-foreground">
              {c.icon}
            </div>
            <div className="mt-3 text-base font-bold">{c.label}</div>
            <p className="mt-1 text-xs text-muted-foreground">{c.desc}</p>
            <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
              Get Free Quote <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ========== LED EVENT TYPES ========== */
const LED_EVENT_TYPES: { label: string; icon: React.ReactNode; desc: string }[] = [
  { label: "Corporate Events", icon: <Building2 className="h-5 w-5" />, desc: "AGMs, town halls, kickoffs & sales conventions." },
  { label: "Conferences", icon: <Presentation className="h-5 w-5" />, desc: "Stage screens, side screens & speaker confidence monitors." },
  { label: "Exhibitions", icon: <Tag className="h-5 w-5" />, desc: "Booth LED walls & looping brand content." },
  { label: "Concerts", icon: <Mic2 className="h-5 w-5" />, desc: "Outdoor high-bright LED walls for live music." },
  { label: "Weddings", icon: <Heart className="h-5 w-5" />, desc: "Stage backdrops, photo loops & live ceremony streams." },
  { label: "School Events", icon: <GraduationCap className="h-5 w-5" />, desc: "Prize-givings, sports days & cultural shows." },
];

function LedEventTypesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <div className="text-center">
        <div className="text-xs font-bold uppercase tracking-widest text-accent">Event Types We Cover</div>
        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">LED Screen Rental for Every Event in Sri Lanka</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">
          From boardroom-size indoor screens to outdoor stadium walls — we deliver, install, operate and dismantle islandwide.
        </p>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LED_EVENT_TYPES.map((e) => (
          <button
            key={e.label}
            type="button"
            onClick={() => openQuoteModal(`LED Screen Rental — ${e.label}`)}
            className="group flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-left shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:border-primary/40"
          >
            <div className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-[image:var(--gradient-accent)] text-accent-foreground">
              {e.icon}
            </div>
            <div>
              <div className="font-bold">{e.label}</div>
              <p className="mt-1 text-xs text-muted-foreground">{e.desc}</p>
              <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                Check Availability <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

function FeatureGrid({ title, items }: { title: string; items: { icon: React.ReactNode; title: string; body: string }[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {items.map((it) => (
          <div key={it.title} className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary">{it.icon}</div>
            <div className="font-semibold">{it.title}</div>
            <p className="mt-2 text-sm text-muted-foreground">{it.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Bullets({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {items.map((t) => (
          <li key={t} className="flex items-start gap-3 rounded-lg border border-border bg-card p-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-accent" />
            <span className="text-sm">{t}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ProcessSteps() {
  const steps = [
    { t: "Discover", d: "We learn your business, audience and KPIs." },
    { t: "Strategise", d: "We craft a channel + creative plan tied to results." },
    { t: "Launch", d: "Campaigns go live across selected media in days." },
    { t: "Optimise", d: "Weekly reporting, A/B tests and ongoing scaling." },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <h2 className="text-2xl font-bold sm:text-3xl">Our 4-step process</h2>
      <ol className="mt-8 grid gap-5 md:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.t} className="rounded-xl border border-border bg-card p-6">
            <div className="text-sm font-mono text-accent">0{i + 1}</div>
            <div className="mt-1 font-semibold">{s.t}</div>
            <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <h2 className="text-2xl font-bold sm:text-3xl">Frequently asked questions</h2>
      <div className="mt-6 space-y-3">
        {items.map((f) => (
          <details key={f.q} className="group rounded-lg border border-border bg-card p-5">
            <summary className="cursor-pointer list-none font-semibold marker:hidden">{f.q}</summary>
            <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* ========== CATEGORY HUB ========== */
export function CategoryHubTemplate({
  category,
  extraLinks,
  h1Override: h1OverrideProp,
  introOverride,
  reducedCtas,
  extraContent,
}: {
  category: Category;
  extraLinks?: { href: string; label: string; anchor?: string }[];
  h1Override?: string;
  introOverride?: string;
  reducedCtas?: boolean;
  extraContent?: React.ReactNode;
}) {
  const { phone } = useSiteContact();
  resetHomeAnchor(category.slug);
  setExtraLinks(
    (extraLinks ?? []).map((l) => ({
      ...l,
      label: l.label.replace(/\s*\(home\)\s*/i, "").trim(),
    })),
  );
  const h1 = `${titleCase(category.hubKeyword)}`;
  const digitalGuide = getDigitalGuide(category.slug);
  const longForm = buildCategoryLongForm(category);
  const uniqueCat = getServiceUniqueContent(category.slug);
  const hasUnique = uniqueCat.length > 0;
  const h1Override = getPrintingH1Override(category.slug);
  const isPrinting = category.slug === "printing-services-sri-lanka";
  const isAtl = category.slug === "atl-advertising-sri-lanka";
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE.url}/${category.slug}#service`,
    name: `${category.title} in Sri Lanka`,
    serviceType: category.title,
    description: digitalGuide?.answer ?? category.intro,
    url: `${SITE.url}/${category.slug}`,
    provider: { "@id": `${SITE.url}/#organization` },
    areaServed: { "@type": "Country", name: "Sri Lanka" },
    audience: { "@type": "BusinessAudience", name: "Sri Lankan businesses" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${category.title} services`,
      itemListElement: category.services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: titleCase(s.keyword),
          url: `${SITE.url}/${s.slug}`,
        },
      })),
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <Hero
        kicker={`${category.title} Sri Lanka`}
        h1={h1OverrideProp ?? (digitalGuide ? `${digitalGuide.label} in Sri Lanka` : h1Override?.h1 ?? `${category.title} in Sri Lanka — ${category.short}`)}
        intro={introOverride ?? digitalGuide?.answer ?? h1Override?.intro ?? category.intro}
        crumbs={[{ label: "Home", to: "/" }, { label: h1 }]}
      />
      {/* PRINTING HUB: browse first, then CTA further down */}
      {isPrinting ? <PrintingTopCategoryCards /> : null}
      {category.slug === "event-management-sri-lanka" ? <LedEventTypesSection /> : null}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <h2 className="text-2xl font-bold sm:text-3xl">Our {category.title.toLowerCase()} services</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {category.services.map((s) => (
            <Link key={s.slug} to={`/${s.slug}` as never} className="group rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:border-primary/40">
              <div className="text-base font-semibold">{titleCase(s.keyword)}</div>
              <p className="mt-2 text-sm text-muted-foreground">Learn more about {titleCase(s.keyword)} and how we deliver results.</p>
              <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                View service <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>
      {/* Printing hub: high-intent mid-page WhatsApp CTA right after the services grid */}
      {isPrinting ? <MidContentWhatsAppCTA service={category.title} /> : null}
      {extraContent ? <>{extraContent}</> : null}
      {digitalGuide ? <DigitalMarketingGuide path={category.slug} showFaqs={false} /> : null}
      {/* PRIORITY: unique content first */}
      {hasUnique && !digitalGuide ? (
        <section className="mx-auto max-w-3xl px-4 py-8">
          <LongFormBlocks blocks={uniqueCat} />
        </section>
      ) : null}
      {!isPrinting && !reducedCtas ? <MidContentWhatsAppCTA service={category.title} /> : null}
      {/* Hub long-form SEO content with mid CTA split */}
      {isPrinting ? (
        <PrintingExtraWithMidCTA blocks={PRINTING_HUB_EXTRA} service={category.title} />
      ) : null}
      {isAtl ? (
        <PrintingExtraWithMidCTA blocks={ATL_EXTRA} service={category.title} />
      ) : null}
      {!hasUnique && !digitalGuide ? (
        <>
          {longForm.blocks.length ? (
            <section className="mx-auto max-w-3xl px-4 py-8">
              <LongFormBlocks blocks={longForm.blocks} />
            </section>
          ) : null}
          <FeatureGrid
            title={`Why brands choose us for ${category.title.toLowerCase()}`}
            items={[
              { icon: <Target className="h-5 w-5" />, title: "Strategy first", body: "Every campaign starts with audience, message and channel mix." },
              { icon: <TrendingUp className="h-5 w-5" />, title: "Measurable ROI", body: "Transparent reporting on reach, engagement and conversions." },
              { icon: <Users className="h-5 w-5" />, title: "Local expertise", body: "Deep market knowledge across Sinhala, Tamil and English audiences." },
            ]}
          />
          <ProcessSteps />
        </>
      ) : null}
      {isPrinting && hasUnique ? (
        <>
          <FeatureGrid
            title={`Why brands choose us for ${category.title.toLowerCase()}`}
            items={[
              { icon: <Target className="h-5 w-5" />, title: "Strategy first", body: "Every print job starts with substrate, finish and turnaround planning." },
              { icon: <TrendingUp className="h-5 w-5" />, title: "Same-day in Colombo", body: "Rush banners, signage and cards delivered same day across Colombo." },
              { icon: <Users className="h-5 w-5" />, title: "Trusted by 500+ brands", body: "From SMEs to enterprises — consistent colour and on-time delivery." },
            ]}
          />
          <ProcessSteps />
        </>
      ) : null}
      {category.blog.length ? (
        <section className="mx-auto max-w-7xl px-4 py-12">
          <h2 className="text-2xl font-bold sm:text-3xl">{category.title} insights & guides</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {category.blog.map((b) => (
              <Link key={b.slug} to={`/blog/${b.slug}` as never} className="rounded-lg border border-border bg-card p-4 hover:border-primary/40">
                <div className="text-sm font-semibold">{titleCase(b.keyword)}</div>
                <div className="mt-1 text-xs text-muted-foreground">Read the guide →</div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
      <div className="mx-auto max-w-7xl px-4">
        <CTASection
          headline={`Have a question about ${category.title.toLowerCase()} in Sri Lanka?`}
          sub={`Free guidance from real specialists — call ${phone} or send an inquiry.`}
          service={category.title}
        />
      </div>
      <RelatedCategories categorySlug={category.slug} />
      <FaqList
        items={(() => {
          if (digitalGuide) return digitalGuide.faqs;
          const base = getPageFaqs(category.slug).length ? getPageFaqs(category.slug) : longForm.faqs;
          const extras = isPrinting ? PRINTING_HUB_EXTRA_FAQS : isAtl ? ATL_EXTRA_FAQS : [];
          if (!extras.length) return base;
          const merged = [...base];
          for (const f of extras) {
            if (!merged.some((b) => b.q.toLowerCase() === f.q.toLowerCase())) merged.push(f);
          }
          return merged;
        })()}
      />
      <TodayCrossLinks currentSlug={category.slug} />
      {category.slug !== "printing-services-sri-lanka" ? (
        <section className="mx-auto max-w-7xl px-4 pb-10">
          <div className="rounded-xl border border-border bg-muted/40 p-5 text-sm">
            <span className="font-semibold">Looking for print?</span>{" "}
            Browse Sri Lanka's most complete range of{" "}
            <Link to="/printing-services-sri-lanka" className="text-primary underline-offset-2 hover:underline font-semibold">
              printing services Sri Lanka
            </Link>{" "}
            — large format, banners, flex, signage, vehicle branding, business cards, packaging and 35+ more, with same-day jobs in Colombo.
          </div>
        </section>
      ) : null}
      {(!reducedCtas) ? <InlineInquiryForm service={category.title} /> : null}
      <HubConversionBadge slug={category.slug} />
    </>
  );
}

/* ========== SUB-SERVICE ========== */
export function ServicePageTemplate({
  category,
  keyword,
  extraLinks,
  children,
  childrenAfterHeading,
}: {
  category: Category;
  keyword: string;
  extraLinks?: { href: string; label: string; anchor?: string }[];
  children?: import("react").ReactNode;
  /** Place `children` after this h2 section instead of directly under the hero. */
  childrenAfterHeading?: string;
}) {
  const { phone } = useSiteContact();
  const title = titleCase(keyword);
  const longForm = buildServiceLongForm(category, keyword);
  const slug = category.services.find((s) => s.keyword === keyword)?.slug ?? "";
  const digitalGuide = getDigitalGuide(slug);
  resetHomeAnchor(slug);
  setExtraLinks(
    (extraLinks ?? []).map((l) => ({
      ...l,
      label: l.label.replace(/\s*\(home\)\s*/i, "").trim(),
    })),
  );
  const overrideFaqs = getPageFaqs(slug);
  const baseFaqs = overrideFaqs.length ? overrideFaqs : longForm.faqs;
  const extraFaqsForSlug =
    slug === "roll-up-banner-printing-sri-lanka" ? ROLL_UP_BANNER_EXTRA_FAQS
    : slug === "led-sign-board-sri-lanka" ? LED_SIGN_BOARD_EXTRA_FAQS
    : slug === "banner-printing-sri-lanka" ? BANNER_PRINTING_EXTRA_FAQS
    : slug === "window-sticker-printing-sri-lanka" ? WINDOW_STICKER_EXTRA_FAQS
    : slug === "embossed-printing-sri-lanka" ? EMBOSSED_PRINTING_EXTRA_FAQS
    : slug === "corporate-gifting-sri-lanka" ? CORPORATE_GIFTING_EXTRA_FAQS
    : slug === "led-screen-rental-sri-lanka" ? LED_SCREEN_RENTAL_EXTRA_FAQS
    : slug === "annual-report-printing-sri-lanka" ? ANNUAL_REPORT_PRINTING_EXTRA_FAQS
    : slug === "wristband-sri-lanka" ? WRISTBAND_EXTRA_FAQS
    : slug === "pen-printing-sri-lanka" ? PEN_PRINTING_EXTRA_FAQS
    : slug === "backdrop-printing-sri-lanka" ? BACKDROP_PRINTING_EXTRA_FAQS
    : slug === "mug-printing-sri-lanka" ? MUG_PRINTING_EXTRA_FAQS
    : [];
  const faqs = extraFaqsForSlug.length
    ? [...baseFaqs, ...extraFaqsForSlug.filter(f => !baseFaqs.some(b => b.q.toLowerCase() === f.q.toLowerCase()))]
    : baseFaqs;
  const uniqueSvc = getServiceUniqueContent(slug);
  const uniqueSplit =
    children && childrenAfterHeading
      ? splitBlocksAtHeading(uniqueSvc, childrenAfterHeading)
      : null;
  const uniquePrint = getPrintingServiceContent(slug);
  const hasUnique = uniqueSvc.length > 0 || uniquePrint.length > 0;
  const h1Override = getPrintingH1Override(slug);
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE.url}/${slug}#service`,
    name: title,
    serviceType: title,
    category: category.title,
    description: digitalGuide?.answer ?? `Professional ${title} services for businesses across Sri Lanka — strategy, creative, media and reporting under one team.`,
    url: `${SITE.url}/${slug}`,
    provider: { "@id": `${SITE.url}/#organization` },
    areaServed: { "@type": "Country", name: "Sri Lanka" },
    audience: { "@type": "BusinessAudience", name: "Sri Lankan businesses" },
    isPartOf: { "@id": `${SITE.url}/${category.slug}#service` },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <Hero
        kicker={`${category.title} • Sri Lanka`}
        h1={digitalGuide ? `${digitalGuide.label} in Sri Lanka` : h1Override?.h1 ?? `${title} — Get Found, Get Customers`}
        intro={digitalGuide?.answer ?? h1Override?.intro ?? `Looking for the best ${title} solution? We design, plan and execute high-performing ${title} campaigns for businesses across Sri Lanka. Strategy, creative and media — all under one team.`}
        crumbs={[
          { label: "Home", to: "/" },
          { label: category.title, to: `/${category.slug}` },
          { label: title },
        ]}
      />
      {slug === "led-screen-rental-sri-lanka" ? <LedEventTypesSection /> : null}
      {children && !uniqueSplit ? children : null}
      {category.slug === "printing-services-sri-lanka" ? <PrintingTopCategoryCards /> : null}
      {/* PRIORITY: unique content first — drives reading + trust + CTA clicks */}
      {digitalGuide ? <DigitalMarketingGuide path={slug} showFaqs={false} /> : null}
      {uniqueSvc.length && !digitalGuide ? (
        <section className="mx-auto max-w-3xl px-4 py-12">
          {uniqueSplit ? (
            <>
              <LongFormBlocks blocks={uniqueSplit[0]} />
              {children}
              <LongFormBlocks blocks={uniqueSplit[1]} />
            </>
          ) : (
            <LongFormBlocks blocks={uniqueSvc} />
          )}
        </section>
      ) : null}
      {uniquePrint.length ? (
        <section className="mx-auto max-w-3xl px-4 py-8">
          <LongFormBlocks blocks={uniquePrint} />
        </section>
      ) : null}
      {category.slug === "printing-services-sri-lanka" && (uniquePrint.length || uniqueSvc.length) ? (
        <PrintingPowerCTA service={title} />
      ) : null}
      {slug === "roll-up-banner-printing-sri-lanka" ? (
        <PrintingExtraWithMidCTA blocks={ROLL_UP_BANNER_EXTRA} service={title} />
      ) : null}
      {slug === "led-sign-board-sri-lanka" ? (
        <PrintingExtraWithMidCTA blocks={LED_SIGN_BOARD_EXTRA} service={title} />
      ) : null}
      {slug === "banner-printing-sri-lanka" ? (
        <PrintingExtraWithMidCTA blocks={BANNER_PRINTING_EXTRA} service={title} />
      ) : null}
      {slug === "window-sticker-printing-sri-lanka" ? (
        <PrintingExtraWithMidCTA blocks={WINDOW_STICKER_EXTRA} service={title} />
      ) : null}
      {slug === "embossed-printing-sri-lanka" ? (
        <PrintingExtraWithMidCTA blocks={EMBOSSED_PRINTING_EXTRA} service={title} />
      ) : null}
      {slug === "annual-report-printing-sri-lanka" ? (
        <PrintingExtraWithMidCTA blocks={ANNUAL_REPORT_PRINTING_EXTRA} service={title} />
      ) : null}
      {slug === "wristband-sri-lanka" ? (
        <PrintingExtraWithMidCTA blocks={WRISTBAND_EXTRA} service={title} />
      ) : null}
      {slug === "pen-printing-sri-lanka" ? (
        <PrintingExtraWithMidCTA blocks={PEN_PRINTING_EXTRA} service={title} />
      ) : null}
      {slug === "backdrop-printing-sri-lanka" ? (
        <PrintingExtraWithMidCTA blocks={BACKDROP_PRINTING_EXTRA} service={title} />
      ) : null}
      {slug === "mug-printing-sri-lanka" ? (
        <PrintingExtraWithMidCTA blocks={MUG_PRINTING_EXTRA} service={title} />
      ) : null}
      {(() => {
        const slugsWithMidCta = new Set([
          "roll-up-banner-printing-sri-lanka",
          "led-sign-board-sri-lanka",
          "banner-printing-sri-lanka",
          "window-sticker-printing-sri-lanka",
          "embossed-printing-sri-lanka",
          "annual-report-printing-sri-lanka",
          "wristband-sri-lanka",
          "pen-printing-sri-lanka",
          "backdrop-printing-sri-lanka",
          "mug-printing-sri-lanka",
        ]);
        // Mid CTA already injected by PrintingExtraWithMidCTA — skip extra one.
        return slugsWithMidCta.has(slug) ? null : <MidContentWhatsAppCTA service={title} />;
      })()}
      {slug === "corporate-gifting-sri-lanka" ? (
        <section className="mx-auto max-w-3xl px-4 py-8">
          <LongFormBlocks blocks={CORPORATE_GIFTING_EXTRA} />
        </section>
      ) : null}
      {slug === "led-screen-rental-sri-lanka" ? (
        <section className="mx-auto max-w-3xl px-4 py-8">
          <LongFormBlocks blocks={LED_SCREEN_RENTAL_EXTRA} />
        </section>
      ) : null}
      {/* Generic template sections — only when no unique content exists, to avoid duplicate SEO content across pages */}
      {!hasUnique && !digitalGuide ? (
        <>
          <section className="mx-auto max-w-3xl px-4 py-12">
            <h2 className="text-2xl font-bold sm:text-3xl">Why {title} works in Sri Lanka</h2>
            <p className="mt-4 text-muted-foreground">
              {title} remains one of the most effective ways for Sri Lankan brands to reach the right audience at the right time. Whether you are a startup, SME or enterprise, our team blends data, creativity and local insight to deliver measurable results — leads, sales, awareness or brand love.
            </p>
            <p className="mt-4 text-muted-foreground">
              We handle the complete journey: strategy, audience research, creative production, media buying, campaign launch, optimisation and detailed reporting. You stay in control while we do the heavy lifting.
            </p>
          </section>
          <Bullets
            title={`What's included in our ${title} service`}
            items={[
              "Discovery call & objective setting",
              "Audience research & competitor analysis",
              "Creative concept & content production",
              "Channel selection & media planning",
              "Campaign setup, launch & QA",
              "Continuous optimisation & A/B testing",
              "Transparent weekly performance reporting",
              "Dedicated account manager",
            ]}
          />
          <FeatureGrid
            title={`Why choose us for ${title}`}
            items={[
              { icon: <Target className="h-5 w-5" />, title: "Goal-driven", body: "Every rupee tied to a measurable outcome." },
              { icon: <Sparkles className="h-5 w-5" />, title: "Creative that converts", body: "On-brand creative built for the Sri Lankan audience." },
              { icon: <TrendingUp className="h-5 w-5" />, title: "Always-on optimisation", body: "Weekly tuning to keep results climbing." },
            ]}
          />
          <ProcessSteps />
          {longForm.blocks.length ? (
            <section className="mx-auto max-w-3xl px-4 py-8">
              <LongFormBlocks blocks={longForm.blocks} />
            </section>
          ) : null}
        </>
      ) : null}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="text-2xl font-bold sm:text-3xl">Related {category.title.toLowerCase()} services</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {category.services
            .filter((s) => s.keyword !== keyword)
            .map((s) => (
              <Link key={s.slug} to={`/${s.slug}` as never} className="rounded-lg border border-border bg-card p-4 hover:border-primary/40">
                <div className="font-semibold">{titleCase(s.keyword)}</div>
                <div className="mt-1 text-xs text-muted-foreground">Explore service →</div>
              </Link>
            ))}
        </div>
      </section>
      <FaqList items={digitalGuide?.faqs ?? faqs} />
      <TodayCrossLinks currentSlug={slug} />
      <div className="mx-auto max-w-7xl px-4">
        <CTASection
          headline={`Want clear answers about ${title}?`}
          sub={`Tell us your goal — we'll explain options, channels and what to expect. Call ${phone}.`}
          service={title}
        />
      </div>
      <RelatedCategories categorySlug={category.slug} />
      {category.slug !== "printing-services-sri-lanka" ? (
        <section className="mx-auto max-w-7xl px-4 pb-10">
          <div className="rounded-xl border border-border bg-muted/40 p-5 text-sm">
            <span className="font-semibold">Need printing too?</span>{" "}
            Explore our full range of{" "}
            <Link to="/printing-services-sri-lanka" className="text-primary underline-offset-2 hover:underline font-semibold">
              printing services Sri Lanka
            </Link>{" "}
            — banners, flex, signage, vehicle branding, business cards, packaging and 35+ more, with same-day jobs available in Colombo.
          </div>
        </section>
      ) : null}
      <InlineInquiryForm service={title} />
    </>
  );
}

/* ========== BLOG ARTICLE ========== */
export function BlogArticleTemplate({
  category,
  keyword,
  extraLinks,
}: {
  category: Category;
  keyword: string;
  extraLinks?: { href: string; label: string; anchor?: string }[];
}) {
  const title = titleCase(keyword);
  const article = buildBlogArticle(category, keyword);
  const filteredExtra = (extraLinks ?? []).map((l) => ({
    ...l,
    label: l.label.replace(/\s*\(home\)\s*/i, "").trim(),
  }));
  setExtraLinks(filteredExtra);
  const slug = category.blog.find((b) => b.keyword === keyword)?.slug ?? "";
  const digitalGuide = getDigitalGuide(`blog/${slug}`);
  resetHomeAnchor(`blog/${slug}`);
  const url = `${SITE.url}/blog/${slug}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: digitalGuide?.title ?? `${title}: Complete Guide`,
    description: digitalGuide?.description ?? `Everything Sri Lankan businesses need to know about ${title}.`,
    inLanguage: "en-LK",
    mainEntityOfPage: url,
    url,
    image: `${SITE.url}/og-home.jpg`,
    author: { "@id": `${SITE.url}/#organization` },
    publisher: { "@id": `${SITE.url}/#organization` },
    about: { "@type": "Thing", name: category.title },
    articleSection: category.title,
    keywords: [keyword, category.hubKeyword, "Sri Lanka", "advertising"].join(", "),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Hero
        kicker="Insights & Guides"
        h1={digitalGuide ? `${digitalGuide.label} in Sri Lanka: Practical Guide` : `${title}: Complete Guide`}
        intro={digitalGuide?.answer ?? `Everything Sri Lankan businesses need to know about ${title} — strategies, channels, costs to consider, common mistakes and how to choose the right partner.`}
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Blog" },
          { label: title },
        ]}
      />
      <article className="mx-auto max-w-3xl px-4 py-12">
        {filteredExtra.length ? (
          <div className="mb-8 rounded-lg border border-border bg-muted/30 p-5">
            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Related on this site
            </div>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {filteredExtra.map((l) => (
                <li key={l.href}>
                  <Link to={l.href as never} className="text-primary underline-offset-4 hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {!digitalGuide ? <LongFormBlocks blocks={article.blocks} /> : null}
      </article>
      {digitalGuide ? <DigitalMarketingGuide path={`blog/${slug}`} showFaqs={false} /> : null}
      <div className="mx-auto max-w-7xl px-4">
        <CTASection
          headline={`Still have questions about ${title}?`}
          sub={`Free phone & WhatsApp guidance — talk to a real Sri Lankan advertising specialist.`}
          service={title}
        />
      </div>
      <FaqList items={digitalGuide?.faqs ?? article.faqs} />
      {filteredExtra.length ? (
        <section className="mx-auto max-w-7xl px-4 py-10">
          <h2 className="text-2xl font-bold">Recommended reading</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredExtra.map((l) => (
              <Link
                key={l.href}
                to={l.href as never}
                className="rounded-lg border border-border bg-card p-4 hover:border-primary/40"
              >
                <div className="font-semibold">{l.label}</div>
                <div className="mt-1 text-xs text-muted-foreground">Learn more →</div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="text-2xl font-bold">Explore related services</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {category.services.slice(0, 6).map((s) => (
            <Link key={s.slug} to={`/${s.slug}` as never} className="rounded-lg border border-border bg-card p-4 hover:border-primary/40">
              <div className="font-semibold">{titleCase(s.keyword)}</div>
              <div className="mt-1 text-xs text-muted-foreground">View service →</div>
            </Link>
          ))}
        </div>
      </section>
      {category.slug !== "printing-services-sri-lanka" ? (
        <section className="mx-auto max-w-7xl px-4 pb-10">
          <div className="rounded-xl border border-border bg-muted/40 p-5 text-sm">
            <span className="font-semibold">Need print collateral?</span>{" "}
            See Sri Lanka's most complete{" "}
            <Link to="/printing-services-sri-lanka" className="text-primary underline-offset-2 hover:underline font-semibold">
              printing services Sri Lanka
            </Link>{" "}
            hub — banners, flex, signage, vehicle branding, packaging and 35+ more.
          </div>
        </section>
      ) : null}
    </>
  );
}