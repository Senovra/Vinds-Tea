import { pick } from "@/lib/content";

export type OpChapter = { n: string; title: string; text: string; slot: string };
type Ops = {
  hero: { title: string; intro: string };
  chapters: OpChapter[];
  brief: { title: string; text: string }[];
  factories: { name: string; place: string }[];
  facts: { label: string; value: string }[];
  gallery: string[];
};

// Only confirmed statements, plus guidance for buyers. Factories, facts and gallery
// appear once the client supplies them.
const live: Ops = {
  hero: {
    title: "Our *operations*",
    intro: "Tea manufacturing, wholesale and export, from our own factories in Sri Lanka.",
  },
  chapters: [
    { n: "01", title: "Manufacture", text: "Tea made in our own factories in Sri Lanka.", slot: "operations/chapter-01" },
    { n: "02", title: "Wholesale", text: "Tea supplied wholesale to trade customers.", slot: "operations/chapter-02" },
    { n: "03", title: "Export", text: "Tea exported to buyers abroad.", slot: "operations/chapter-03" },
  ],
  brief: [
    { title: "The tea", text: "The type and grade of tea you are looking for." },
    { title: "Quantity", text: "The volumes you need and how often." },
    { title: "Destination", text: "Where the tea needs to be delivered." },
    { title: "Timing", text: "When you need it, and any key dates." },
  ],
  factories: [],
  facts: [],
  gallery: [],
};

const sample: Ops = {
  ...live,
  factories: [
    { name: "[Sample] Factory name", place: "[Sample] Location, Sri Lanka" },
    { name: "[Sample] Factory name", place: "[Sample] Location, Sri Lanka" },
  ],
  facts: [
    { label: "Factories", value: "00" },
    { label: "Capacity", value: "00" },
    { label: "Team", value: "00" },
    { label: "Markets", value: "00" },
  ],
    gallery: [1, 2, 3, 4, 5, 6].map((n) => `operations/factory-0${n}`),
};

export const operations = pick(live, sample);