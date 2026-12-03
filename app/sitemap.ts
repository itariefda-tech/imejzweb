import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: "https://imejz-furniture.com/",
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://imejz-furniture.com/tentang/",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
