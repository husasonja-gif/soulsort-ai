import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entry = (path: string, priority: number) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority,
  });
  return [
    entry("/", 1),
    entry("/workshops", 0.9),
    entry("/executive-coaching", 0.9),
    entry("/about", 0.8),
    entry("/contact", 0.7),
    entry("/privacy", 0.2),
  ];
}
