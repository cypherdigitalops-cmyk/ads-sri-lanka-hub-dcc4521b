import type { Block } from "@/data/content-engine";

/**
 * Splits long-form content blocks at the section that starts with `heading`.
 *
 * Returns [before, after], where `before` ends at the close of that section
 * (just before the next h2) and `after` holds every remaining section. This
 * lets a page place a promo block after a specific ranking section instead of
 * at the very top of the page.
 *
 * Returns null when the heading is not present, so callers can fall back to
 * their default placement.
 */
export function splitBlocksAtHeading(
  blocks: Block[],
  heading: string,
): [Block[], Block[]] | null {
  if (!heading) return null;

  const start = blocks.findIndex(
    (b) => (b.type === "h2" || b.type === "h3") && b.text.includes(heading),
  );
  if (start === -1) return null;

  const next = blocks.findIndex((b, i) => i > start && b.type === "h2");
  const end = next === -1 ? blocks.length : next;

  return [blocks.slice(0, end), blocks.slice(end)];
}
