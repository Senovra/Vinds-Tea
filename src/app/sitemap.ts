import type { MetadataRoute } from "next";
import { env } from "@/lib/env";

export const dynamic = "force-static";

const routes = ["", "/about", "/history", "/operations", "/quality", "/contact", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `${env.siteUrl}${r}/`,
    lastModified: new Date(),
    changeFrequency: r === "" ? "weekly" : "monthly",
    priority: r === "" ? 1 : 0.7,
  }));
}