import type { MetadataRoute } from "next";
import { indexableRoutes } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return indexableRoutes.map((route) => ({
    url: new URL(route.path, site.url).href,
    lastModified: new Date(route.lastModified ?? "2026-11-25"),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
