import type { MetadataRoute } from "next";
import { PORTFOLIO } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-21");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: PORTFOLIO.siteUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${PORTFOLIO.siteUrl}/resume`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = PORTFOLIO.projects.map(
    (project) => ({
      url: `${PORTFOLIO.siteUrl}/projects/${project.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    })
  );

  return [...staticRoutes, ...projectRoutes];
}
