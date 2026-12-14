import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/workshops", "/executive-coaching", "/about", "/contact", "/privacy"],
      disallow: ["/login", "/dashboard", "/onboarding", "/r/", "/bmnl/", "/analytics", "/debug", "/admin/", "/api/", "/blog", "/portal", "/edge"],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
