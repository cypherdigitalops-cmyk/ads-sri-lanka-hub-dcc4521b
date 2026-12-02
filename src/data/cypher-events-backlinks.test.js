import { describe, expect, test } from "bun:test";
import { CYPHER_EVENTS_BACKLINKS, CYPHER_EVENTS_HOME_BACKLINKS, getEventBacklink } from "./cypher-events-backlinks";

describe("Cypher Events destination selection", () => {
  test("covers the 65 existing pages with the PDF's three destination groups", () => {
    const destinations = Object.values(CYPHER_EVENTS_BACKLINKS).map((entry) => entry.href.replace(/\/$/, ""));
    expect(destinations).toHaveLength(65);
    expect(destinations.filter((url) => url === "https://cypherevents.lk/event-planning-sri-lanka")).toHaveLength(15);
    expect(destinations.filter((url) => url === "https://cypherevents.lk/event-management-sri-lanka")).toHaveLength(30);
    expect(destinations.filter((url) => url === "https://cypherevents.lk")).toHaveLength(20);
  });

  test("preserves the three distinct destinations on the overlapping event pages", () => {
    expect(getEventBacklink("/event-planners-sri-lanka")?.href).toBe("https://cypherevents.lk/event-planning-sri-lanka");
    expect(getEventBacklink("/event-management-sri-lanka")?.href).toBe("https://cypherevents.lk/event-management-sri-lanka/");
    expect(getEventBacklink("/event-marketing-sri-lanka")?.href).toBe("https://cypherevents.lk/");
  });

  test("normalizes trailing slashes and ignores query strings without assigning links to unrelated pages", () => {
    expect(getEventBacklink("/event-planners-sri-lanka/?source=search#intro")?.href).toBe("https://cypherevents.lk/event-planning-sri-lanka");
    for (const path of ["/", "/admin", "/login", "/printing-services-sri-lanka", "/seo-services-sri-lanka", "/event-planning-sri-lanka"]) {
      expect(getEventBacklink(path)).toBeUndefined();
    }
  });
});
test("every existing-page link uses its requested keyword", () => {
  for (const [path, e] of Object.entries(CYPHER_EVENTS_BACKLINKS)) {
    const expected = path === "/conference-management-sri-lanka"
      ? "event management in Sri Lanka"
      : e.href.includes("event-planning")
        ? "event planning Sri Lanka"
        : e.href.includes("event-management")
          ? "event management Sri Lanka"
          : "event management companies in Sri Lanka";
    expect(e.anchor).toBe(expected);
  }
});

test("uses the six newly supplied anchors and destinations", () => {
  expect(CYPHER_EVENTS_HOME_BACKLINKS["event-management"]).toMatchObject({
    href: "https://cypherevents.lk/",
    anchor: "event management companies in Sri Lanka",
  });
  expect(CYPHER_EVENTS_HOME_BACKLINKS.process).toMatchObject({
    href: "https://cypherevents.lk/event-planning-sri-lanka",
    anchor: "event planning in Sri Lanka",
  });
  expect(getEventBacklink("/event-planners-sri-lanka")).toMatchObject({
    href: "https://cypherevents.lk/event-planning-sri-lanka",
    anchor: "event planning Sri Lanka",
  });
  expect(getEventBacklink("/corporate-event-management-sri-lanka")).toMatchObject({
    href: "https://cypherevents.lk/event-management-sri-lanka",
    anchor: "event management Sri Lanka",
  });
  expect(getEventBacklink("/conference-management-sri-lanka")).toMatchObject({
    href: "https://cypherevents.lk/event-management-sri-lanka",
    anchor: "event management in Sri Lanka",
  });
  expect(getEventBacklink("/event-management-colombo")).toMatchObject({
    href: "https://cypherevents.lk/",
    anchor: "event management companies in Sri Lanka",
  });
});
