# Editing content

All text lives in src/content/. Components should not need editing for text changes.

## Pages: show or hide
src/content/pages.ts: set status to "live" or "pending". Pending pages are hidden from the menu,
footer and sitemap, and show a "being prepared" notice.

## Company facts
src/content/claims.ts: activities (manufacturer, wholesaler, exporter), address, and whether the
address is the head office (role: "confirmed" changes the label from "Address" to "Head office").

## Site-wide details
src/content/site.ts: email, phone, hours, description, social links.
- Phone and hours: when filled, they appear in the footer automatically.
- Social links: paste each profile URL into href to activate its icon.

## Add History milestones
src/content/history.ts: in the "live" object, add milestones:
  { year: "1998", title: "...", text: "...", slot: "history/milestone-01" }
Only real, client-approved dates. Then set /history to "live" in pages.ts and add the photo to Cloudinary.

## Add certifications and awards
src/content/quality.ts: in the "live" object, add items to certifications or awards
(title, issuer, year, scope, slot). Only documented items. Then set /quality to "live".

## Add factories, figures and gallery photos
src/content/operations.ts: fill factories, facts and gallery in the "live" object.

## Leadership, vision, mission, values
src/content/about.ts: add chapters or leadership in the "live" object.

## Homepage wording
src/content/home.ts. Emphasised words are wrapped in *stars*, for example *meant*.

## FAQ
src/content/faq.ts. Answers must be confirmed facts only. They feed the FAQ structured data too.

## Maintenance mode
src/content/maintenance.ts: set enabled to true, commit, push. Set back to false to reopen.

## Colour theme
src/content/theme.ts: "forest" (client's choice) or "leaf".

## Legal pages
src/content/legal/privacy.ts and terms.ts: replace every [CLIENT TO COMPLETE] with approved wording,
then set /privacy and /terms to "live".