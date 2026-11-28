import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://utilitydatausa.com";

  return [
    { url: `${baseUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/how-it-works`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/data-coverage`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/resources`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/developers`, changeFrequency: "weekly", priority: 0.8 }
  ];
}
