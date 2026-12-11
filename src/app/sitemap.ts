import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/seo";

const sitemapEntries: {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}[] = [
  { path: "", priority: 1.0, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/ai-solutions", priority: 0.9, changeFrequency: "monthly" },
  { path: "/cybersecurity", priority: 0.9, changeFrequency: "monthly" },
  { path: "/software-engineering", priority: 0.9, changeFrequency: "monthly" },
  { path: "/data-analytics", priority: 0.9, changeFrequency: "monthly" },
  { path: "/staff-augmentation", priority: 0.9, changeFrequency: "monthly" },
  { path: "/about", priority: 0.85, changeFrequency: "monthly" },
  { path: "/leadership", priority: 0.85, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.85, changeFrequency: "monthly" },
  { path: "/industries", priority: 0.8, changeFrequency: "monthly" },
  { path: "/global-presence", priority: 0.8, changeFrequency: "monthly" },
  { path: "/careers", priority: 0.8, changeFrequency: "weekly" },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
];

const LAST_MODIFIED = new Date("2026-12-11T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency,
    priority,
  }));
}
