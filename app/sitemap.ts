import { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const now = new Date();

  const sections = [
    { path: "", priority: 1 },
    { path: "#about", priority: 0.9 },
    { path: "#experience", priority: 0.9 },
    { path: "#achievements", priority: 0.9 },
    { path: "#running", priority: 0.8 },
    { path: "#skills", priority: 0.8 },
    { path: "#contact", priority: 0.8 },
  ];

  return [
    ...sections.map(({ path, priority }) => ({
      url: `${baseUrl}/${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority,
    })),
    {
      url: `${baseUrl}/llms.txt`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
  ];
}
