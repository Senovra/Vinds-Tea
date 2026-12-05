# QA checklist

Test on Chrome and Edge on desktop, plus a real phone. Tick each line.

## Every page
[ ] Loads without console errors (F12)
[ ] Header text is readable over every section (flips dark/light)
[ ] Menu works on mobile and Esc closes it
[ ] No horizontal scroll at 360px, 768px, 1280px, 1920px
[ ] Keyboard: Tab reaches every link and button; focus is visible; Skip link works
[ ] Reduced motion (Windows: Settings > Accessibility > Visual effects > Animation effects OFF): site usable, no loader, no scroll animations
[ ] Every heading shows ALL its words

## Home
[ ] Loader: outline, water fill, curtain; click skips; reload replays; no replay when changing pages
[ ] Hero video opens, then shrinks as you scroll; poster shows if video blocked
[ ] Intro images, index list, process dial, FAQ, closing section all work

## Other pages
[ ] About: chapter index follows scroll
[ ] Operations: all chapters, no cut-off headings
[ ] Contact: form validates; real test enquiry arrives in the inbox; map card and links work
[ ] 404 page appears for a wrong address
[ ] History / Quality / Privacy / Terms are hidden when SHOW_SAMPLES is false

## Content
[ ] No placeholder, "sample", "TBC" or "[CLIENT TO COMPLETE]" text on the public site
[ ] No invented facts (check docs/CONTENT-REGISTER.md)
[ ] Footer: email, address, social icons, Senovra logo, back to top

## Technical
[ ] npm run build passes
[ ] https://vinds-tea.site/robots.txt blocks crawlers until launch, then allows
[ ] Lighthouse (Chrome DevTools) mobile: Performance, Accessibility, SEO scores recorded
[ ] Video file under about 25 MB