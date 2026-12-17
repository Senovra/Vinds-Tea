import { pick } from "@/lib/content";
import type { Milestone } from "@/components/history/TimelineReel";

type History = { hero: { title: string; intro: string }; milestones: Milestone[] };

// Milestones come from the company's story. Set ready: true once a real photo is mapped to the slot.
// The reel appears publicly only when three or more are ready.
const all: (Milestone & { ready: boolean })[] = [
  { year: "The beginning", title: "A rented factory", text: "New Laksakanda Tea Factory, rented. At the start it handled approximately 3,000 kg of green tea leaves.", slot: "history/milestone-01", ready: false },
  { year: "Year 3", title: "The factory becomes his own", text: "Within three years he purchased New Laksakanda Tea Factory, then making approximately 20,000 kg of made tea a month.", slot: "history/milestone-02", ready: false },
  { year: "Expansion", title: "Kehelwala Tea Factory", text: "The acquisition of Kehelwala Tea Factory and its plantation land, by direct purchase.", slot: "history/milestone-03", ready: false },
  { year: "2025", title: "Silver Award", text: "Sabaragamuwa Provincial Entrepreneur Awards, Extra Large Category, Industry Sector.", slot: "history/milestone-04", ready: false },
  { year: "2026", title: "Two Gold Awards", text: "Sabaragamuwa Provincial Entrepreneur Awards, Extra Large Category, Industry Sector, and the Gold Award for Business Excellence in the Tea Industry.", slot: "history/milestone-05", ready: false },
  { year: "Today", title: "New Laksakanda Tea Factory", text: "Producing up to 150,000 kg of made tea a month.", slot: "history/milestone-06", ready: false },
];

const live: History = {
  hero: {
    title: "Our *history*",
    intro: "The story behind Vinds Tea International, told through the journey of Mr. Darshana Subash Abewickrama.",
  },
  milestones: all.filter((m) => m.ready),
};

const sample: History = { ...live, milestones: all };

export const history = pick(live, sample);