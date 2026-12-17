// Hand-written additions for the Social Media Marketing cluster, keyed by pathname.
// Added on top of the generated guide: existing copy is kept, nothing is replaced except title/description.
import { HUB_AND_CORE } from "./social-cluster/core";
import { ADS_PAGES } from "./social-cluster/ads";
import { PLATFORM_PAGES } from "./social-cluster/platforms";
import { ARTICLE_PAGES } from "./social-cluster/articles";
import { ARTICLE_PAGES_B } from "./social-cluster/articles-b";

export type ClusterBlock =
  | { p: string }
  | { list: string[] }
  | { steps: string[] }
  | { table: { head: string[]; rows: string[][] } };
export type ClusterSection = { heading: string; blocks: ClusterBlock[] };
export type ClusterPage = {
  path: string;
  title: string;
  description: string;
  h1?: string;
  hubLink?: string;
  sections: ClusterSection[];
  faqs: { q: string; a: string }[];
};

export const SOCIAL_HUB_PATH = "/social-media-marketing-sri-lanka";

function cells(line: string) {
  return line.replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
}

export function parseClusterPage(path: string, src: string): ClusterPage {
  const page: ClusterPage = { path, title: "", description: "", sections: [], faqs: [] };
  let section: ClusterSection | undefined;
  let question: string | undefined;
  for (const raw of src.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (question !== undefined) { page.faqs.push({ q: question, a: line }); question = undefined; continue; }
    if (line.startsWith("title: ")) { page.title = line.slice(7); continue; }
    if (line.startsWith("desc: ")) { page.description = line.slice(6); continue; }
    if (line.startsWith("h1: ")) { page.h1 = line.slice(4); continue; }
    if (line.startsWith("hub: ")) { page.hubLink = line.slice(5); continue; }
    if (line.startsWith("?? ")) { question = line.slice(3); continue; }
    if (line.startsWith("## ")) { section = { heading: line.slice(3), blocks: [] }; page.sections.push(section); continue; }
    if (!section) continue;
    const last = section.blocks[section.blocks.length - 1];
    if (line.startsWith("- ")) {
      if (last && "list" in last) last.list.push(line.slice(2)); else section.blocks.push({ list: [line.slice(2)] });
    } else if (/^\d+\. /.test(line)) {
      const text = line.replace(/^\d+\. /, "");
      if (last && "steps" in last) last.steps.push(text); else section.blocks.push({ steps: [text] });
    } else if (line.startsWith("|")) {
      if (last && "table" in last) last.table.rows.push(cells(line)); else section.blocks.push({ table: { head: cells(line), rows: [] } });
    } else {
      section.blocks.push({ p: line });
    }
  }
  return page;
}

const RAW: Record<string, string> = { ...HUB_AND_CORE, ...ADS_PAGES, ...PLATFORM_PAGES, ...ARTICLE_PAGES, ...ARTICLE_PAGES_B };

export const SOCIAL_CLUSTER: Record<string, ClusterPage> = Object.fromEntries(
  Object.entries(RAW).map(([path, src]) => [path, parseClusterPage(path, src)]),
);

export function getClusterPage(pathname: string): ClusterPage | undefined {
  const path = `/${pathname.replace(/^\/+|\/+$/g, "")}`;
  return SOCIAL_CLUSTER[path];
}

/** Every page in the cluster except the hub, grouped for the hub's cluster block. */
export const SOCIAL_CLUSTER_GROUPS: { title: string; links: { href: string; label: string }[] }[] = [
  { title: "Management and strategy", links: [
    { href: "/social-media-management-sri-lanka", label: "Social media management" },
    { href: "/social-media-agency-sri-lanka", label: "Choosing a social media agency" },
    { href: "/influencer-marketing-sri-lanka", label: "Influencer marketing" },
    { href: "/blog/community-management-sri-lanka", label: "Community management guide" },
    { href: "/blog/social-media-marketing-kpis-sri-lanka", label: "Social media KPIs to track" },
  ] },
  { title: "Paid social advertising", links: [
    { href: "/facebook-ads-sri-lanka", label: "Facebook ads" },
    { href: "/instagram-ads-sri-lanka", label: "Instagram ads" },
    { href: "/tiktok-ads-sri-lanka", label: "TikTok ads" },
    { href: "/linkedin-ads-sri-lanka", label: "LinkedIn ads" },
    { href: "/youtube-ads-sri-lanka", label: "YouTube ads" },
    { href: "/facebook-ads-cost-sri-lanka", label: "Facebook ads costs" },
  ] },
  { title: "Platform marketing", links: [
    { href: "/facebook-marketing-sri-lanka", label: "Facebook marketing" },
    { href: "/instagram-marketing-sri-lanka", label: "Instagram marketing" },
    { href: "/tiktok-marketing-sri-lanka", label: "TikTok marketing" },
    { href: "/linkedin-marketing-sri-lanka", label: "LinkedIn marketing" },
    { href: "/youtube-marketing-sri-lanka", label: "YouTube marketing" },
    { href: "/whatsapp-marketing-sri-lanka", label: "WhatsApp marketing" },
  ] },
  { title: "Content and creative", links: [
    { href: "/social-media-post-design-sri-lanka", label: "Social media post design" },
    { href: "/blog/content-creation-sri-lanka", label: "Content creation guide" },
    { href: "/blog/reels-marketing-sri-lanka", label: "Reels marketing guide" },
    { href: "/blog/viral-marketing-sri-lanka", label: "Viral marketing guide" },
    { href: "/blog/youtube-video-marketing-sri-lanka", label: "YouTube video marketing guide" },
  ] },
  { title: "Planning guides", links: [
    { href: "/blog/social-media-marketing-sri-lanka", label: "Social media marketing: practical guide" },
    { href: "/blog/social-media-campaigns-sri-lanka", label: "Social media campaigns" },
    { href: "/blog/social-media-advertising-sri-lanka", label: "Social media advertising" },
    { href: "/blog/facebook-advertising-sri-lanka", label: "Facebook advertising guide" },
    { href: "/blog/instagram-advertising-sri-lanka", label: "Instagram advertising guide" },
    { href: "/blog/tiktok-advertising-sri-lanka", label: "TikTok advertising guide" },
    { href: "/blog/best-time-to-run-facebook-ads-in-sri-lanka", label: "When to schedule Facebook ads" },
    { href: "/blog/how-to-run-tiktok-ads-in-sri-lanka-step-by-step", label: "How to set up TikTok ads" },
  ] },
];
