import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { ServiceBriefPage, serviceBriefHead } from "@/components/site/ServiceBriefPage";

const PATH = "/corporate-stationery-printing-sri-lanka";

export const Route = createFileRoute("/corporate-stationery-printing-sri-lanka")({
  head: () => serviceBriefHead(PATH),
  component: Page,
});

function Page() {
  return (
    <PageShell>
      <ServiceBriefPage path={PATH} />
    </PageShell>
  );
}
