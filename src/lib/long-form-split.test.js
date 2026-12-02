import { describe, expect, it } from "vitest";
import { splitBlocksAtHeading } from "./long-form-split";
import { SERVICE_UNIQUE_CONTENT } from "../data/service-unique-content";

const LEAFLET = "leaflet-distribution-sri-lanka";
const HOW_IT_WORKS = "How Professional Leaflet Distribution Works";

describe("splitBlocksAtHeading", () => {
  it("keeps the leaflet how-it-works section above the packages", () => {
    const blocks = SERVICE_UNIQUE_CONTENT[LEAFLET];
    const split = splitBlocksAtHeading(blocks, HOW_IT_WORKS);
    expect(split).not.toBeNull();

    const [before, after] = split;
    // The ranking intro and the how-it-works section stay in the first half.
    expect(before.some((b) => b.type === "h2" && b.text.includes("Unlock Local Growth"))).toBe(true);
    expect(before.some((b) => b.type === "h2" && b.text.includes(HOW_IT_WORKS))).toBe(true);

    // The packages slot now sits before the pricing section, not above the intro.
    expect(after[0]?.type).toBe("h2");
    expect(after[0]?.text).toContain("Pricing Factors");

    // Nothing is dropped or duplicated by the split.
    expect(before.length + after.length).toBe(blocks.length);
  });

  it("returns null when the heading is not on the page", () => {
    expect(splitBlocksAtHeading(SERVICE_UNIQUE_CONTENT[LEAFLET], "Not A Real Section")).toBeNull();
    expect(splitBlocksAtHeading([], HOW_IT_WORKS)).toBeNull();
  });
});
