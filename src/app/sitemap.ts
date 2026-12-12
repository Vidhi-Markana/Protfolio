import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/experience", "/skills", "/projects", "/contact"];
  return [...pages, ...projects.map((p) => `/projects/${p.slug}`)].map((path) => ({ url: SITE_URL + path }));
}
