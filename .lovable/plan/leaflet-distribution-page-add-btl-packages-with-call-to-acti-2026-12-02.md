# Leaflet distribution page: add BTL packages with call-to-action buttons

## Unchanged
- URL /leaflet-distribution-sri-lanka, page title, meta description, H1, and all existing content and links

## Added (copy taken word for word from your document)
A new packages section on the page, placed below the existing opening content:
1. Promoter rates note: "Promoters from Rs. 6,000 upwards per person, per full day", plus the line about what the final rate depends on
2. Three package cards:
   - Starter Campaign, with the "Get Starter Rates on WhatsApp" button
   - Growth Campaign, highlighted as "Most Popular", with the "Get Growth Rates on WhatsApp" button
   - Brand Power Campaign, with the "Plan My Campaign on WhatsApp" button
   Each card shows its list of features and "Contact us for rates".
3. The line "All packages can be customised..." under the cards, with a Call button

Every button opens WhatsApp or a call to 077 143 7707, with a ready-written message that names the package.

## Look
Cards in the site's existing colours and fonts. The middle card is raised and highlighted, and each feature has a tick icon. Cards sit side by side on desktop and stack on phones.

## Technical details
- Data in src/data/leaflet-btl-packages.ts and a new LeafletBtlPackages component, passed into ServicePageTemplate through a new optional slot, so other pages are not affected.
- The packages use 0771437707 directly, so the rest of the page's contact routing stays as it is.
