import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { ServiceBriefPage, serviceBriefHead } from "@/components/site/ServiceBriefPage";

const PATH = "/drone-photography-sri-lanka";

export const Route = createFileRoute("/drone-photography-sri-lanka")({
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
