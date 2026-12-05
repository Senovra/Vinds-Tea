import type { MetadataRoute } from "next";
import { env } from "@/lib/env";
import { pages, isVisible } from "@/content/pages";

export const dynamic = "force-static";

const routes = ["", ...pages.filter((p) => isVisible(p.status)).map((p) => p.href)];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `${env.siteUrl}${r}/`,
    lastModified: new Date(),
    changeFrequency: r === "" ? "weekly" : "monthly",
    priority: r === "" ? 1 : 0.7,
  }));
}