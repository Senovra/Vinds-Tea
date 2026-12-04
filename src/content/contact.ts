import { site } from "./site";

export const contact = {
  hero: {
    eyebrow: "Contact us",
    title: "Let's talk *business*.",
    intro: "For wholesale and export enquiries, send us a message and our team will respond.",
  },
  details: [
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "Head office", value: "144/6, 15th Lane, Edirisinghe Rd, Nugegoda, Sri Lanka" },
    { label: "Phone", value: "[Phone number: client to supply]" },
    { label: "Hours", value: "[Business hours: client to supply]" },
  ],
  mapLink: "https://share.google/EMJe1h3cS43yQoDMo",
  // Paste the address (or "Vinds Tea International, <town>") here to show the embedded map
    mapQuery: "144/6, 15th Lane, Edirisinghe Rd, Nugegoda, Sri Lanka",
};