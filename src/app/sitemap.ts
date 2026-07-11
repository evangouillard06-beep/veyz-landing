import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";

// sitemap.xml généré à partir des pages du site (SEO multi-pages).
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "", priority: 1, freq: "monthly" },
    { path: "/methode", priority: 0.9, freq: "monthly" },
    { path: "/exemples", priority: 0.9, freq: "monthly" },
    { path: "/exemples/assistant-email", priority: 0.8, freq: "monthly" },
    { path: "/a-propos", priority: 0.6, freq: "yearly" },
    { path: "/contact", priority: 0.8, freq: "yearly" },
  ];

  return routes.map((r) => ({
    url: `${siteConfig.url}${r.path}`,
    lastModified: now,
    changeFrequency: r.freq,
    priority: r.priority,
  }));
}
