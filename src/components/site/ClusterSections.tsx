import { Fragment } from "react";
import { Link } from "@tanstack/react-router";
import type { ClusterSection } from "@/data/social-media-cluster-content";

/** Renders text with [label](/path) links as in-app links that blend with body copy. */
export function InlineLinks({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (m && m[1] && m[2]) {
          return <Link key={i} to={m[2] as never} className="font-medium text-primary underline underline-offset-4">{m[1]}</Link>;
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

export function ClusterSections({ sections, level = "h3" }: { sections: ClusterSection[]; level?: "h2" | "h3" }) {
  const Heading = level;
  return (
    <>
      {sections.map((section) => (
        <div key={section.heading} className="mt-9">
          <Heading className={level === "h2" ? "text-2xl font-bold sm:text-3xl" : "text-xl font-semibold"}>{section.heading}</Heading>
          {section.blocks.map((block, i) => {
            if ("p" in block) {
              return <p key={i} className="mt-4 text-base leading-relaxed text-muted-foreground"><InlineLinks text={block.p} /></p>;
            }
            if ("list" in block) {
              return (
                <ul key={i} className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-muted-foreground">
                  {block.list.map((item) => <li key={item}><InlineLinks text={item} /></li>)}
                </ul>
              );
            }
            if ("steps" in block) {
              return (
                <ol key={i} className="mt-4 list-decimal space-y-2 pl-5 text-base leading-relaxed text-muted-foreground">
                  {block.steps.map((item) => <li key={item}><InlineLinks text={item} /></li>)}
                </ol>
              );
            }
            return (
              <div key={i} className="mt-5 overflow-x-auto rounded-lg border border-border">
                <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                  <thead className="bg-muted/50 text-foreground">
                    <tr>{block.table.head.map((h, c) => <th key={c} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {block.table.rows.map((row, r) => (
                      <tr key={r} className="border-t border-border">
                        {row.map((cell, c) => c === 0
                          ? <th key={c} scope="row" className="px-4 py-3 font-medium text-foreground">{cell}</th>
                          : <td key={c} className="px-4 py-3 text-muted-foreground">{cell}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })}
        </div>
      ))}
    </>
  );
}
