import { site } from "./site";
import { location, locationLabel } from "./claims";

export const contact = {
  hero: {
    eyebrow: "Contact us",
    title: "Let's talk *business*.",
    intro: "For wholesale and export enquiries, send us a message and our team will respond.",
  },
  details: [
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: locationLabel, value: location.address },
  ],
  mapLink: "https://share.google/EMJe1h3cS43yQoDMo",
  mapQuery: location.address,
};