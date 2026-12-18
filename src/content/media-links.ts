// ═══════════════════════════════════════════════════════════════════════
//  PASTE CLOUDINARY LINKS HERE. This is the only file you need for images.
//
//  How:  Cloudinary → Media Library → click the file → "Copy URL"
//        → paste it between the quotes below → save → commit and push.
//
//  • Leave "" to keep what is there now (the current photo or a placeholder).
//  • Use files from the Vinds Cloudinary account only (cloud name dyyasn38).
//  • A pasted link always wins over the older src/content/media-map.ts.
//  • Videos: paste a link that contains /video/upload/.
//  • Need more slots (more certificates, awards or leaders)? Add a new line with
//    the next number, then use that slot name in the matching content file.
//
//  NOT in this file:
//    Music ................ src/content/music.ts → url
//    Logo ................. replace the file public/placeholders/logo.jpg
//    Browser tab icon ..... replace the file src/app/icon.jpg
//    Senovra footer logo .. SENOVRA_LOGO in src/components/layout/SiteFooter.tsx
// ═══════════════════════════════════════════════════════════════════════

export const mediaLinks: Record<string, string> = {
  // ───────────────────────── HOME PAGE ─────────────────────────
  // VIDEO. The first screen. Opens full screen, then shrinks to the side as you scroll.
  // Landscape 16:9, 8–15 seconds, under 100 MB.
  "home/hero-drone": "",
  // Still photo behind the hero video (shows while it loads, or if it cannot play). Landscape, 2400 px wide.
  "home/hero-poster": "",

  // "Who we are" collage, three photos beside the statement.
  "home/intro-a": "", // large portrait photo (4:5), opens with a diagonal wipe
  "home/intro-b": "", // square photo (1:1), opens as a circle
  "home/intro-c": "", // landscape photo (3:2), opens sideways

  // "Three ways we work", the photo that opens when a row is hovered or tapped. Landscape 3:2.
  "home/index-manufacture": "",
  "home/index-wholesale": "",
  "home/index-export": "",

  // "How tea is made" wheel. One photo per stage, shown inside the circle. Square crop works best.
  "home/process-01": "", // Plucking
  "home/process-02": "", // Withering
  "home/process-03": "", // Rolling
  "home/process-04": "", // Oxidation
  "home/process-05": "", // Drying
  "home/process-06": "", // Sorting
  "home/process-07": "", // Packing

  // ───────────────────────── ABOUT PAGE ─────────────────────────
  "about/philosophy": "", // photo in the top banner. Landscape 3:2.
  // Leadership portraits. These show only when people are added in src/content/about.ts. Vertical 4:5.
  "about/leadership-01": "",
  "about/leadership-02": "",
  "about/leadership-03": "",

  // ───────────────────────── OPERATIONS PAGE ─────────────────────────
  "operations/hero": "", // photo in the top banner. Landscape 16:9.
  "operations/chapter-01": "", // "Manufacture" chapter
  "operations/chapter-02": "", // "Wholesale" chapter
  "operations/chapter-03": "", // "Export" chapter
  // "Inside the factories" gallery strip. Any shape, at least 2000 px wide.
  "operations/factory-01": "",
  "operations/factory-02": "",
  "operations/factory-03": "",
  "operations/factory-04": "",
  "operations/factory-05": "",
  "operations/factory-06": "",

  // ───────────────────────── HISTORY PAGE ─────────────────────────
  "history/hero": "", // photo in the top banner of the History page. Landscape 4:3 or 16:9.
  // Timeline reel. Each photo fills the whole screen behind its milestone (landscape 16:9, 2000+ px wide).
  // A milestone appears on the live site automatically once its link is pasted.
  // The reel itself appears when 3 or more milestones have a photo.
  "history/milestone-01": "", // "The beginning": the rented factory
  "history/milestone-02": "", // "Year 3": the factory becomes his own
  "history/milestone-03": "", // "Expansion": Kehelwala Tea Factory
  "history/milestone-04": "", // "2025": Silver Award
  "history/milestone-05": "", // "2026": the two Gold Awards
  "history/milestone-06": "", // "Today": New Laksakanda Tea Factory

  // ───────────────────────── QUALITY & RECOGNITION PAGE ─────────────────────────
  // These show when certificates and awards are added in src/content/quality.ts.
  // Each item there has a `slot` field. Put the same slot name here.
  "quality/cert-01": "", // certificate scan or photo
  "quality/cert-02": "",
  "quality/cert-03": "",
  "quality/award-01": "", // award photo (4:3)
  "quality/award-02": "",
};