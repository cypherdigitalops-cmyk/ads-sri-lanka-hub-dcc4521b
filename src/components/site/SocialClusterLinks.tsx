import { Link } from "@tanstack/react-router";
import { SOCIAL_CLUSTER_GROUPS } from "@/data/social-media-cluster-content";

/** Hub-only block linking to every page in the Social Media Marketing cluster. */
export function SocialClusterLinks() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12" aria-labelledby="social-cluster-heading">
      <h2 id="social-cluster-heading" className="text-2xl font-bold sm:text-3xl">Explore every social media marketing topic</h2>
      <p className="mt-3 max-w-3xl text-muted-foreground">
        Each guide below covers one part of social media marketing in Sri Lanka in more detail, from choosing a provider to running ads on a single platform.
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SOCIAL_CLUSTER_GROUPS.map((group) => (
          <div key={group.title} className="rounded-lg border border-border bg-card p-5">
            <h3 className="font-semibold">{group.title}</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link to={link.href as never} className="text-primary underline-offset-4 hover:underline">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
