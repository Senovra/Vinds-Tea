export const env = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vinds-tea.site",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  maintenance: process.env.NEXT_PUBLIC_MAINTENANCE_MODE === "true",
  showPlaceholderTags: process.env.NEXT_PUBLIC_SHOW_PLACEHOLDER_TAGS !== "false",
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "",
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "",
  placeholderHeroVideo: process.env.NEXT_PUBLIC_PLACEHOLDER_HERO_VIDEO ?? "",
  forceMotion: process.env.NEXT_PUBLIC_FORCE_MOTION === "true",
};