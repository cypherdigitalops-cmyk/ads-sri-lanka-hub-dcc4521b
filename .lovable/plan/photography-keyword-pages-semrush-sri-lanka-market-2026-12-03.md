# Photography keyword pages (Semrush, Sri Lanka market)

Existing photography pages: Photography Sri Lanka, Event Photography, Photo Booth / 360 Photo Booth, Drone Rental, Drone Videography, Event Videography. New pages below fill the gaps.

## Keyword data (Semrush estimates, Sri Lanka, monthly)

| Keyword | Searches | Difficulty |
|---|---|---|
| photo studio near me | ~9,900 | Moderate (34) |
| photographers in sri lanka | ~320 | Low (23) |
| wedding photography sri lanka | ~260 | Low (20) |
| photo studio colombo | ~260 | Moderate (30) |
| photographer near me | ~210 | Low |
| baby photography sri lanka | ~170 | Low |
| wedding photographers in sri lanka | ~140 | Low |
| camera rental sri lanka | ~90 | Low |
| product photography / videography sri lanka | ~30 | Low |
| pre shoot, food, fashion, hotel, drone, birthday, portrait, passport photo | ~10–20 each | Low |

## New pages to build (priority order)

1. /photo-studios-colombo — targets "photo studio colombo" and "photo studio near me" (biggest traffic)
2. /photographers-sri-lanka — "photographers in sri lanka", "photographer near me"
3. /wedding-photography-sri-lanka — wedding photography + wedding photographers
4. /baby-photography-sri-lanka — baby, newborn, maternity, family shoots
5. /camera-rental-sri-lanka — camera and lens hire
6. /product-photography-sri-lanka — product, ecommerce and jewellery shoots
7. /pre-shoot-sri-lanka — pre-shoot, engagement and homecoming
8. /food-photography-sri-lanka — restaurants and menus
9. /hotel-photography-sri-lanka — hotels, villas, real estate and interiors
10. /fashion-photography-sri-lanka — fashion, model and portfolio shoots
11. /corporate-photography-sri-lanka — headshots, portraits, office shoots
12. /birthday-photography-sri-lanka — birthdays and kids parties
13. /videography-sri-lanka — general and wedding videography
14. /drone-photography-sri-lanka — aerial photos

## How each page is built
- Educational, information-hub style (not a single agency), ~900–1,200 words, no prices or placeholders.
- Unique title, description, H1, FAQs with FAQ schema.
- Quote / WhatsApp / Call buttons using the main site number.
- Links to the Photography hub, related photo pages, printing (photo prints, albums) and event pages.
- Added to the Photography category, homepage directory, search, sitemap and llms.txt.
- Add-only link sentences on the Photography hub, Event Photography and Video Production pages pointing to the new pages.

## Technical details
- Reuse `src/data/service-brief-pages.ts` + `ServiceBriefPage` renderer with thin routes.
- Add-only links via `src/data/brief-existing-links.ts`.
- Register in `src/data/site.ts` / `service-catalog.ts`; extend catalog tests.
