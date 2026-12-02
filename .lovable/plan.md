# Build the 20 new service pages from your brief, linked into the site

## What I checked
- Your brief: 20 new pages, about 90 link sentences for existing pages, and a sitemap section.
- None of the 20 addresses exist yet. Every other link in the brief already points to a real page, so nothing will be broken once the 20 are built.
- The brief matches the Semrush research I did for Sri Lanka. Most of these pages target search terms with low competition, for example name board (about 480 searches a month), sign board (590), rubber stamp (590), laser cutting (1,000), printing shop (2,900) and invitation cards (2,400). These are Semrush estimates.

## The 20 pages
Signage: Sign Boards (main page), Name Boards, Digital Signage, Office Name Plates
Printing: Printing Shop Colombo (main page), Rubber Stamps, Feather Flags, Corporate Stationery (main page), Plan Printing, Invitation Cards
Cutting & Engraving: Laser Cutting, Laser Engraving, CNC Cutting
Gifts & Awards: Medals, Keytags
Events: Exhibition Stand Builder
Design: Sticker Design
Audio & Content: Voice Over, Jingle Production, Copywriting

## How the pages will rank and pass strength to each other
```text
Strong existing pages (printing, LED sign board, events, gifts, industry pages)
        │ about 90 added sentences with keyword links (from your brief)
        ▼
Main pages: Sign Boards · Printing Shop Colombo · Corporate Stationery
        │ link down to every page in their group
        ▼
Detail pages: Name Boards, Rubber Stamps, Laser Cutting ...
        │ link back up to their main page and across to related pages
        ▼
Every page ends with a Get Quote button
```
- Each page has its own title, description and heading, plus a breadcrumb (Home > Services > page) and FAQ search data.
- The pages are added to the Services page and the right groups. They also go into the sitemap and the AI-readable page list.
- Existing page copy stays as it is. The link sentences are only added after a paragraph, using the same add-only approach as the Cypher Events links.

## Brief rules I will follow
- I use your copy word for word.
- I remove any sentence, table row or list item that still contains a placeholder such as [add address], [add hours] or [add price ranges]. There are about 40 of these. Nothing gets made up.
- "Prices" sections keep only the general wording ("depends on size... we'll send a quote") with no figures, which fits your rule of no standard pricing.
- I don't change any existing page titles, addresses or sitemap entries.

## Things to confirm (I build as written unless you say otherwise)
- The brief speaks as one company ("our CNC machines", "visit our shop"). The site's main rule says it's an advertising hub, not a single agency. I will keep the copy exactly as you supplied it.
- The Printing Shop Colombo page loses its address, hours and map lines until you send the real ones.

## Order of work
1. Build the 20 pages.
2. Add them to the Services menu and the Services page groups.
3. Add the link sentences to existing pages, but only where the target page now exists.
4. Update the sitemap and the AI-readable page list.
5. Check every page in the browser: it opens, has one heading, the right title and description, a working FAQ, and links that all work. Then I send you a list of the new addresses.

## Technical details
- `src/data/service-brief-pages.ts`: the 20 pages are parsed from the brief by a script, with the exact copy. Placeholders are stripped there, and the module is safe to load in the browser.
- The route files stay thin and use a shared renderer that reuses the existing Markdown renderer, `PageShell`, `CTASection`, and breadcrumb and FAQ JSON-LD. The look matches `/led-sign-board-sri-lanka`.
- `src/data/brief-existing-links.ts`: a map from page address to added sentence, rendered after the opening paragraph by the shared templates and standalone pages. The Cypher Events link component pattern is reused.
- Slugs are added to the categories in `src/data/site.ts`, plus `public/sitemap.xml` without invented lastmod dates, and `public/llms.txt`.
- Tests check: 20 unique pages, no placeholder text left, every internal link resolves, and every link sentence points to an existing page.
