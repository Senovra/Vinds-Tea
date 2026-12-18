import { pick } from "@/lib/content";
import { env } from "@/lib/env";
import { hasMedia } from "@/lib/cloudinary";
import type { Milestone } from "@/components/history/TimelineReel";

type History = { hero: { title: string; intro: string }; milestones: Milestone[] };

// Wording comes from the company's story. Replace the labels ("The beginning", "Expansion")
// with real years once the company confirms them.
// Photos: paste each link in src/content/media-links.ts (history/milestone-01 … 06).
// A milestone appears on the live site automatically once its photo link exists.
// The reel shows when 3 or more milestones have a photo.
const all: Milestone[] = [
  { year: "The beginning", title: "A rented factory", text: "New Laksakanda Tea Factory, rented. At the start it handled approximately 3,000 kg of green tea leaves.", slot: "history/milestone-01" },
  { year: "Year 3", title: "The factory becomes his own", text: "Within three years he purchased New Laksakanda Tea Factory, then making approximately 20,000 kg of made tea a month.", slot: "history/milestone-02" },
  { year: "Expansion", title: "Kehelwala Tea Factory", text: "The acquisition of Kehelwala Tea Factory and its plantation land, by direct purchase.", slot: "history/milestone-03" },
  { year: "2025", title: "Silver Award", text: "Sabaragamuwa Provincial Entrepreneur Awards, Extra Large Category, Industry Sector.", slot: "history/milestone-04" },
  { year: "2026", title: "Two Gold Awards", text: "Sabaragamuwa Provincial Entrepreneur Awards, Extra Large Category, Industry Sector, and the Gold Award for Business Excellence in the Tea Industry.", slot: "history/milestone-05" },
  { year: "Today", title: "New Laksakanda Tea Factory", text: "Producing up to 150,000 kg of made tea a month.", slot: "history/milestone-06" },
];

const live: History = {
  hero: {
    title: "Our *history*",
    intro: "The story behind Vinds Tea International, told through the journey of Mr. Darshana Subash Abewickrama.",
  },
  milestones: all.filter((m) => hasMedia(m.slot)),
};

// Local review mode shows all six with placeholder photos. The public site never does.
const sample: History = { ...live, milestones: env.reviewMode ? all : live.milestones };

export const history = pick(live, sample);