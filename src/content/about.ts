import { pick } from "@/lib/content";
import { site } from "./site";
import { location, locationLabel } from "./claims";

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
    {
      id: "what-we-do",
      label: "What we do",
      body: "Three activities, one company.",
      items: [
        { title: "Manufacture", text: "Tea made in our own factories in Sri Lanka." },
        { title: "Wholesale", text: "Tea supplied wholesale to trade customers." },
        { title: "Export", text: "Tea exported to buyers abroad." },
      ],
    },
    {
      id: "find-us",
      label: locationLabel,
      body: `Vinds Tea International (Pvt) Ltd, ${location.address}.`,
    },
  ],
  leadership: [],
};

const sample: About = {
  ...live,
  chapters: [
    live.chapters[0],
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
    live.chapters[1],
    live.chapters[2],
  ],
  leadership: [
    { name: "[Sample] Name", role: "[Sample] Title" },
    { name: "[Sample] Name", role: "[Sample] Title" },
    { name: "[Sample] Name", role: "[Sample] Title" },
  ],
};

export const about = pick(live, sample);