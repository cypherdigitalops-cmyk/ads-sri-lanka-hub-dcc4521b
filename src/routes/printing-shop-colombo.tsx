import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { ServiceBriefPage, serviceBriefHead } from "@/components/site/ServiceBriefPage";

const PATH = "/printing-shop-colombo";

export const Route = createFileRoute("/printing-shop-colombo")({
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
