import { env } from "@/lib/env";

export type PageStatus = "live" | "pending";
export type PageEntry = { href: string; label: string; status: PageStatus; legal?: boolean };

// Flip a page to "live" once its real content is approved.
// Pending pages are hidden from navigation, the sitemap and search engines.
export const pages: PageEntry[] = [
  { href: "/about", label: "About", status: "pending" },
  { href: "/history", label: "History", status: "pending" },
  { href: "/operations", label: "Operations", status: "pending" },
  { href: "/quality", label: "Quality", status: "pending" },
  { href: "/contact", label: "Contact", status: "live" },
  { href: "/privacy", label: "Privacy Policy", status: "pending", legal: true },
  { href: "/terms", label: "Terms & Conditions", status: "pending", legal: true },
];

export const isVisible = (s: PageStatus) => s === "live" || env.reviewMode;