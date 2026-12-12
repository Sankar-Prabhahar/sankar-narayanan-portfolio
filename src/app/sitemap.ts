import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { projects } from "@/config/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: siteConfig.url, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${siteConfig.url}/work`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/research`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/about`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/contact`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/cv`, lastModified, changeFrequency: "monthly", priority: 0.7 },
  ];

  const projectUrls: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${siteConfig.url}/work/${project.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticPages, ...projectUrls];
}
