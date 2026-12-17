import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Hero } from "@/components/site/Templates";
import { DigitalMarketingGuide } from "@/components/site/DigitalMarketingGuide";
import { CTASection } from "@/components/site/CTASection";
import { SITE } from "@/data/site";
const TITLE = "Facebook Ads Cost Sri Lanka | What Shapes Your Budget";
const DESC = "Understand what Facebook ads cost in Sri Lanka: how the auction works, media spend vs management fees, what raises or lowers cost and how to set a test budget.";
export const Route = createFileRoute("/facebook-ads-cost-sri-lanka")({
 head: () => ({ meta: [
  { title: TITLE }, { name: "description", content: DESC },
  { property: "og:title", content: TITLE }, { property: "og:description", content: DESC },
  { property: "og:type", content: "website" }, { property: "og:url", content: SITE.url + "/facebook-ads-cost-sri-lanka" },
  { name: "twitter:card", content: "summary_large_image" },
 ], links: [{ rel: "canonical", href: SITE.url + "/facebook-ads-cost-sri-lanka" }] }),
 component: () => <PageShell>
  <Hero kicker="Marketing budget guide" h1="Facebook Ads Costs in Sri Lanka" intro={DESC} crumbs={[{ label: "Home", to: "/" }, { label: "Cost Guides", to: "/advertising-rates" }, { label: "Facebook Ads Costs" }]} />
  <DigitalMarketingGuide path="facebook-ads-cost-sri-lanka" />
  <div className="mx-auto max-w-7xl px-4"><CTASection service="Facebook Ads Costs" headline="Request an itemised marketing quote" sub="Share your objective, customer area and available budget range." /></div>
 </PageShell>,
});
