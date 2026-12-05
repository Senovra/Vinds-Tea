import { confirmedActivities } from "./claims";

export const home = {
  hero: {
    headline: "Made in Sri Lanka. *Meant* for the world.",
    labels: confirmedActivities(),
    place: "Sri Lanka",
  },
  statement:
    "Vinds Tea International is a Sri Lankan tea manufacturer, wholesaler and exporter, with tea factories of its own.",
  index: {
    title: "Three ways we *work*.",
    items: [
      { n: "01", title: "Manufacture", text: "Tea made in our own factories in Sri Lanka.", slot: "home/index-manufacture" },
      { n: "02", title: "Wholesale", text: "Tea supplied wholesale to trade customers.", slot: "home/index-wholesale" },
      { n: "03", title: "Export", text: "Tea exported to buyers abroad.", slot: "home/index-export" },
    ],
  },
  // General tea knowledge, NOT a statement of Vinds' own process.
  process: {
    eyebrow: "The craft",
    title: "How tea is *made*",
    note: "The general journey of a tea leaf, from the bush to the pack.",
    stages: [
      { title: "Plucking", text: "Tea begins with the young shoots of the tea bush, typically a bud and its first leaves, picked by hand or by shears.", slot: "home/process-01" },
      { title: "Withering", text: "Fresh leaf is spread out and air moves through it. It softens and loses moisture so it can be rolled without breaking.", slot: "home/process-02" },
      { title: "Rolling", text: "The leaf is rolled and twisted, breaking its cells and releasing the juices that shape flavour.", slot: "home/process-03" },
      { title: "Oxidation", text: "Exposed to air, the leaf darkens and develops colour and aroma. Timing decides the character of the tea.", slot: "home/process-04" },
      { title: "Drying", text: "Hot air stops the oxidation and dries the leaf until it is stable and ready to store.", slot: "home/process-05" },
      { title: "Sorting", text: "The dried tea is sifted and graded by leaf size and style.", slot: "home/process-06" },
      { title: "Packing", text: "The tea is weighed, packed and prepared for dispatch.", slot: "home/process-07" },
    ],
  },
  cta: {
    title: "Start a *conversation*.",
  },
} as const;