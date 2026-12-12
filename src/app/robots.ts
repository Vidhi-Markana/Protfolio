import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Everything is public, for search engines and AI assistants alike
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
