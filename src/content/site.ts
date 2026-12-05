import type { SocialName } from "@/components/ui/SocialIcon";

type Site = {
  name: string;
  shortName: string;
  email: string;
  phone: string;
  hours: string;
  country: string;
  description: string;
  socials: { name: string; icon: SocialName; href: string }[];
};

export const site: Site = {
  name: "Vinds Tea International (Pvt) Ltd",
  shortName: "Vinds Tea",
  email: "info@vinds-tea.site",
  // Fill these in once Danidu confirms them. Empty = the row is hidden.
  phone: "",
  hours: "",
  country: "Sri Lanka",
  description:
    "Vinds Tea International (Pvt) Ltd is a Sri Lankan tea manufacturer, wholesaler and exporter.",
  // Paste real profile URLs to activate each icon.
  socials: [
    { name: "Facebook", icon: "facebook", href: "" },
    { name: "Instagram", icon: "instagram", href: "" },
    { name: "LinkedIn", icon: "linkedin", href: "" },
    { name: "YouTube", icon: "youtube", href: "" },
  ],
};