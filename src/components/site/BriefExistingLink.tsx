import { Fragment } from "react";
import { useLocation } from "@tanstack/react-router";
import { getBriefExistingLink } from "@/data/brief-existing-links";

export function BriefExistingLink({
  path,
  className = "mt-4 max-w-2xl leading-relaxed text-muted-foreground",
}: {
  path?: string;
  className?: string;
}) {
  const pathname = useLocation({ select: (location) => location.pathname });
  const sentence = getBriefExistingLink(path ?? pathname);
  if (!sentence) return null;

  const parts = sentence.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <p className={className} data-brief-link>
      {parts.map((part, i) => {
        const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (m && m[1] && m[2]) {
          return <a key={i} href={m[2]} className="font-medium text-inherit underline underline-offset-2 hover:opacity-80">{m[1]}</a>;
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </p>
  );
}
