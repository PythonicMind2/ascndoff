import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { siteUrl } from "@/content/site";

/**
 * XML sitemap. Generated from the same content modules the pages render from,
 * so a new service appears here automatically.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const core: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/about`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${siteUrl}/contact`, changeFrequency: "yearly", priority: 0.9 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${siteUrl}/services/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...core, ...serviceRoutes].map((entry) => ({
    ...entry,
    lastModified: now,
  }));
}
