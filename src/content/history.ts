import { pick } from "@/lib/content";
import type { Milestone } from "@/components/history/TimelineReel";

type History = { hero: { title: string; intro: string }; milestones: Milestone[] };

// Add real, client-approved milestones here. Never invent dates.
const live: History = {
  hero: { title: "Our *history*", intro: "The story of Vinds Tea International." },
  milestones: [],
};

const sample: History = {
  ...live,
  milestones: [
    { year: "19XX", title: "[Sample] Beginnings", text: "[Sample] Replaced by the real founding story.", slot: "history/milestone-01" },
    { year: "19XX", title: "[Sample] Growth", text: "[Sample] Replaced by a real milestone.", slot: "history/milestone-02" },
    { year: "20XX", title: "[Sample] Expansion", text: "[Sample] Replaced by a real milestone.", slot: "history/milestone-03" },
    { year: "20XX", title: "[Sample] Recognition", text: "[Sample] Replaced by a real milestone.", slot: "history/milestone-04" },
    { year: "Today", title: "[Sample] Present day", text: "[Sample] Replaced by the real present-day summary.", slot: "history/milestone-05" },
  ],
};

export const history = pick(live, sample);