export type Slot = { ratio: string; alt: string; label: string };

// Public ID in Cloudinary = "vinds/" + key  (e.g. vinds/home/intro)
const known: Record<string, Slot> = {
  "home/hero-poster": { ratio: "16/9", alt: "Aerial view of a Sri Lankan tea estate", label: "Hero poster" },
  "home/intro": { ratio: "4/5", alt: "Tea estate in Sri Lanka", label: "Company intro" },
  "home/factory-feature": { ratio: "16/9", alt: "Vinds Tea factory", label: "Factory feature" },
  "home/history-preview": { ratio: "4/3", alt: "Vinds Tea history", label: "History preview" },
  "about/philosophy": { ratio: "3/2", alt: "Tea estate landscape", label: "Philosophy" },
  "operations/hero": { ratio: "16/9", alt: "Tea estate landscape", label: "Operations hero" },
  "operations/wholesale": { ratio: "3/2", alt: "Wholesale operations", label: "Wholesale" },
  "operations/export": { ratio: "3/2", alt: "Export operations", label: "Export" },
  "history/hero": { ratio: "4/3", alt: "", label: "History hero" },
};

export function slotMeta(key: string): Slot {
  return (
    known[key] ?? {
      ratio: key.startsWith("history/") ? "4/3" : "3/2",
      alt: "",
      label: key.split("/").join(" / "),
    }
  );
}