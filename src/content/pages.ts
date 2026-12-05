import { env } from "@/lib/env";

export type PageStatus = "live" | "pending";
export type PageEntry = { href: string; label: string; status: PageStatus; legal?: boolean };

// Flip a page to "live" once its real content is approved.
// Pending pages are hidden from navigation, the sitemap and search engines
// (unless design-preview mode is on).
export const pages: PageEntry[] = [
  { href: "/about", label: "About", status: "live" },
  { href: "/history", label: "History", status: "live" },
  { href: "/operations", label: "Operations", status: "live" },
  { href: "/quality", label: "Quality", status: "live" },
  { href: "/contact", label: "Contact", status: "live" },
  { href: "/privacy", label: "Privacy Policy", status: "live", legal: true },
  { href: "/terms", label: "Terms & Conditions", status: "live", legal: true },
];

export const isVisible = (s: PageStatus) => s === "live" || env.showSamples;