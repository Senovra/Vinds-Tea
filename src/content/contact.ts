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
    mapLink: "https://maps.app.goo.gl/aa3B1aGYWcBCfT9g8",
  coords: { lat: 6.867994777470675, lng: 79.90064565060494 } as { lat: number; lng: number } | null,
  mapQuery: location.address,
};
