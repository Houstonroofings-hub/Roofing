import type { MetadataRoute } from "next";
import { business } from "@/config/business";
import { SERVICES } from "@/data/services";
import { PROJECTS } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const baseUrl = business.website;

  const staticRoutes = [
    "/",
    "/about-us/",
    "/our-work/",
    "/areas-we-cover/",
    "/contact/",
    "/privacy-policy/",
    "/cookie-policy/",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1.0 : 0.8,
  }));

  for (const service of SERVICES) {
    entries.push({
      url: `${baseUrl}${service.href}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    });
  }

  for (const project of PROJECTS) {
    entries.push({
      url: `${baseUrl}/our-work/${project.slug}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  return entries;
}
