# New service pages for AdvertisingSriLanka.lk (Semrush keyword gap research)

## What I checked
- All ~550 pages in the current sitemap.
- Semrush, Sri Lanka market: about 120 search terms for services the hub could cover.
- Volumes are Semrush estimates of monthly Google searches in Sri Lanka. Difficulty is how hard it might be to rank.

## What the site already covers well
Advertising (TV, radio, outdoor, transit), digital marketing, SEO, social media, events, event rentals, printing, corporate gifts, graphic design, video. Gaps are mostly **printing and signage shop services, audio and copy, photography and new digital services**.

## New pages, ranked by demand and how easy they look to rank for

### Group 1: Signs and boards (high demand, low difficulty)
| New page | Main search term | Searches/mo | Difficulty |
|---|---|---|---|
| /name-board-sri-lanka | name board | 480 | Low (13) |
| /sign-board-sri-lanka (main signage page) | sign board | 590 | Low (13) |
| /digital-signage-sri-lanka | digital signage | 110 | Low (0) |
| /led-name-board-sri-lanka | led name board | 20 | Low |
| /acp-cladding-sign-board-sri-lanka | cladding sign board | 20 | Low |

### Group 2: Printing shop services (biggest volume)
| New page | Main search term | Searches/mo | Difficulty |
|---|---|---|---|
| /printing-shop-colombo | printing shop (near me) | 2,900 / 3,600 | Low (10-19) |
| /sticker-design-sri-lanka | sticker design | 720 | Moderate |
| /rubber-stamp-sri-lanka | rubber stamp | 590 | Low (9) |
| /wedding-invitation-card-printing-sri-lanka | wedding invitation cards / wedding card printing | 1,600 / 140 | Med-high |
| /invitation-card-printing-sri-lanka | invitation cards | 2,400 | Moderate |
| /photo-frame-printing-sri-lanka | photo frame | 1,900 | Low (20) |
| /photo-printing-sri-lanka | photo printing | 480 | Low |
| /visiting-card-printing-sri-lanka (local name for business cards) | visiting card printing | 70 | Low |
| /keytag-printing-sri-lanka | keytag | 390 | Low |
| /medal-printing-sri-lanka | medal | 880 | Moderate |

### Group 3: Cutting and engraving
| /laser-cutting-sri-lanka | laser cutting | 1,000 | Low (28) |
| /laser-engraving-sri-lanka | laser engraving | 140 | Low |
| /cnc-cutting-sri-lanka | cnc cutting | 260 | Low |

### Group 4: Sports and team wear
| /cricket-jersey-printing-sri-lanka | cricket jersey | 880 | Low (19) |
| /sports-jersey-printing-sri-lanka | sports jersey | 320 | Low |

### Group 5: Audio, copy and language
| /jingle-production-sri-lanka | jingle | 880 | Moderate |
| /voice-over-sri-lanka | voice over | 210 | High |
| /translation-services-sri-lanka (Sinhala/Tamil/English ad copy) | translation services | 260 | Low (23) |
| /copywriting-sri-lanka | copywriting | 260 | Moderate |
| /content-writing-sri-lanka | content writing | 90 | Low |

### Group 6: Photography and people
| /product-photography-sri-lanka | product photography | 140 | Low |
| /wedding-photography-sri-lanka | wedding photography | 390 | Moderate |
| /brand-promoters-sri-lanka | promoters / promotion girls | 1,000 | High |
| /mascot-costume-sri-lanka | mascot | 590 | Moderate |
| /model-agency-sri-lanka | model agency | 30 | Low |

### Group 7: Digital
| /google-business-profile-sri-lanka | google my business | 3,600 | High |
| /whatsapp-business-api-sri-lanka | whatsapp business api | 210 | Low (11) |
| /web-hosting-sri-lanka | web hosting | 590 | High |
| /mobile-app-development-sri-lanka | mobile app development | 320 | High |
| /facebook-page-creation-sri-lanka | facebook page creation | 260 | High |

Skipped: very broad terms (photography, DJ, logo design, Shopify) are too competitive and already covered by existing pages.

## How each page will work
- Same look as current service pages, with an H1, title and description unique to the page, about 800-1,000 words of useful guide copy, 6 FAQs with FAQ schema, and links to related existing pages (e.g. name board to shop branding, sticker printing).
- No prices, as you asked. Every page ends with Call / WhatsApp / Free Quote, using the existing contact numbers per page type.
- Added to the right category hub (Printing, Outdoor, Digital, Events, Video) so visitors and Google find them, plus the sitemap.
- A new "Signage" section on the printing hub that groups the sign board pages.

## Suggested build order
1. Groups 1 and 2 (15 pages): most searches, easiest to rank.
2. Groups 3 and 4 (5 pages).
3. Groups 5 to 7 (15 pages).

## Technical details
- New pages use the shared ServicePageTemplate; copy lives in a browser-safe data module keyed by pathname (per AGENTS.md rules), with thin route files.
- Slugs appended to categories in src/data/site.ts; public/sitemap.xml updated.
- Digital-group pages (Group 7) get the digital contact number automatically by being added to the digital categories.
- Check: every new page returns 200, has one H1, unique meta, valid FAQ schema, no mobile overflow.
