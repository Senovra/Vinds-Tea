import { maintenance } from "@/content/maintenance";

const reviewMode = process.env.NEXT_PUBLIC_REVIEW_MODE === "false";

export const env = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vinds-tea.site",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  maintenance: maintenance.enabled,
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "",
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "",
  placeholderHeroVideo: process.env.NEXT_PUBLIC_PLACEHOLDER_HERO_VIDEO ?? "",
  // Local testing only. Never set in the deploy workflow.
  forceMotion: process.env.NEXT_PUBLIC_FORCE_MOTION === "true",
  // Internal tags and unfinished pages: review mode only.
  reviewMode,
  showPlaceholderTags: reviewMode,
  // Temporary stock photos. Remove the flag from the workflow once real media is in.
  showStock: reviewMode || process.env.NEXT_PUBLIC_SHOW_STOCK === "true",
};