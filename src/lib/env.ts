import { maintenance } from "@/content/maintenance";

const reviewMode = process.env.NEXT_PUBLIC_REVIEW_MODE === "true";
// Sample content: lets Danidu see fully designed pages before real content arrives.
const showSamples = reviewMode || process.env.NEXT_PUBLIC_SHOW_SAMPLES === "true";

export const env = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vinds-tea.site",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  maintenance: maintenance.enabled,
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "",
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "",
  placeholderHeroVideo: process.env.NEXT_PUBLIC_PLACEHOLDER_HERO_VIDEO ?? "",
  forceMotion: process.env.NEXT_PUBLIC_FORCE_MOTION === "true",
  reviewMode,
  showSamples,
  showPlaceholderTags: reviewMode,
  showStock: showSamples || process.env.NEXT_PUBLIC_SHOW_STOCK === "true",
  themeSwitcher: process.env.NEXT_PUBLIC_THEME_SWITCHER === "true",
};