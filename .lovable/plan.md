# Leaflet distribution page: add BTL packages and campaign details

## What stays exactly as it is
- URL /leaflet-distribution-sri-lanka (no move to /btl-leaflet-campaigns, so rankings stay put)
- Current page title, meta description, H1, opening text, long-form content, FAQs and existing links

## What gets added (copy from your document, word for word)
New sections added below the existing opening, in this order:
1. Trust strip: 6,000+ Promoters, Island-wide Coverage, Photo and Video Reports, Design and Printing Available
2. Promoter rates box: "from Rs. 6,000 upwards per person, per full day" with a WhatsApp button
3. Three package cards: Starter, Growth (shown as "Most Popular"), Brand Power, each with its bullet list and its own WhatsApp button ("Get Starter Rates on WhatsApp" and so on)
4. Add-on services grid (10 items with icons)
5. Industries we serve (15 items as chips)
6. Why choose us (6 benefit cards)
7. Your 8 FAQs added to the page's existing FAQ list and to its Google FAQ data
8. Bottom call-to-action panel: "Ready to put your brand in people's hands?" with WhatsApp and Call buttons
9. Terms and conditions in a collapsible section (closed by default so it doesn't crowd the page)

## Contact number
All buttons on this page use 077 143 7707, as your document says, including the floating WhatsApp and call buttons on this page only. Every other non-digital page keeps 0707310410.

## Look
Same site colours and fonts; package cards with a raised, highlighted middle card, icons for add-ons, soft section backgrounds. Works on phones.

## Technical details
- New data module src/data/leaflet-btl-packages.ts holding the copy; new component LeafletBtlPackages rendered from the route through an optional slot on ServicePageTemplate.
- Add the path to the pathname contact routing so this page resolves to 0771437707.
- Extra FAQs merged via the existing per-slug FAQ mechanism so FAQPage schema includes them.
- WhatsApp buttons prefill a message naming the chosen package.
- Image alt texts and keyword list from the document are used only in alt text and naturally in the new headings, no keyword stuffing.
