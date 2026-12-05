import { pick } from "@/lib/content";
import { site } from "./site";

export type Chapter = {
  id: string;
  label: string;
  body: string;
  items?: { title: string; text: string }[];
};
type About = {
  hero: { title: string; intro: string };
  chapters: Chapter[];
  leadership: { name: string; role: string }[];
};

const live: About = {
  hero: { title: "About *Vinds* Tea", intro: site.description },
  chapters: [
    {
      id: "introduction",
      label: "Introduction",
      body: "Vinds Tea International is a Sri Lankan tea manufacturer, wholesaler and exporter, with tea factories of its own.",
    },
  ],
  leadership: [],
};

const sample: About = {
  ...live,
  chapters: [
    ...live.chapters,
    { id: "vision", label: "Vision", body: "[Sample] Vision statement, to be supplied and approved by the client." },
    { id: "mission", label: "Mission", body: "[Sample] Mission statement, to be supplied and approved by the client." },
    {
      id: "values",
      label: "Values",
      body: "[Sample] The values that guide the company, in the client's own words.",
      items: [
        { title: "[Sample] Value one", text: "[Sample] Supplied by the client." },
        { title: "[Sample] Value two", text: "[Sample] Supplied by the client." },
        { title: "[Sample] Value three", text: "[Sample] Supplied by the client." },
        { title: "[Sample] Value four", text: "[Sample] Supplied by the client." },
      ],
    },
  ],
  leadership: [
    { name: "[Sample] Name", role: "[Sample] Title" },
    { name: "[Sample] Name", role: "[Sample] Title" },
    { name: "[Sample] Name", role: "[Sample] Title" },
  ],
};

export const about = pick(live, sample);