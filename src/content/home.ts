import { site } from "./site";

export const home = {
  hero: {
    eyebrow: "Vinds Tea International · Sri Lanka",
    headline: "Tea, *crafted* in Sri Lanka.",
    sub: site.description,
  },
  marquee: ["Manufacturing", "Wholesale", "Export", "Sri Lanka"],
  intro: {
    eyebrow: "Who we are",
    title: "A Sri Lankan tea house, *built* on its own factories.",
    body: "Placeholder copy. A short introduction to Vinds Tea International will appear here once the client supplies approved wording.",
  },
  stats: [
    { value: "00", label: "Years of operation" },
    { value: "00", label: "Factories" },
    { value: "00", label: "Production capacity" },
    { value: "00", label: "Markets served" },
  ],
  capabilities: {
    eyebrow: "What we do",
    title: "From the *estate* to the world.",
  },
  pillars: [
    { n: "01", title: "Manufacturing", text: "[Placeholder] Our own tea factories in Sri Lanka. Client to supply details.", slot: "home/cap-manufacturing" },
    { n: "02", title: "Wholesale", text: "[Placeholder] Wholesale supply. Client to supply details.", slot: "home/cap-wholesale" },
    { n: "03", title: "Export", text: "[Placeholder] Export to international markets. Client to supply details.", slot: "home/cap-export" },
  ],
  process: {
    eyebrow: "Our process",
    title: "From leaf to *cup*.",
    note: "Generic stages. Client to confirm the stages Vinds performs.",
    stages: ["Withering", "Rolling", "Fermentation", "Drying", "Sorting", "Packing"],
  },
  factory: {
    eyebrow: "Our factories",
    title: "Where the leaf *becomes* tea.",
    caption: "Placeholder image. Factory photography will appear here.",
  },
  recognition: {
    eyebrow: "Quality & recognition",
    title: "Quality, *recognised*.",
    body: "Certifications and awards will appear here once supplied by the client.",
  },
  history: {
    eyebrow: "Our history",
    title: "A story *rooted* in the island.",
    body: "Placeholder copy. A preview of the company timeline will appear here once milestones and dates are confirmed by the client.",
  },
  cta: {
    title: "Let's talk *business*.",
    body: "For wholesale and export enquiries, get in touch with our team.",
  },
};