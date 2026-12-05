import type { MetadataRoute } from "next";
import { INSIGHT_ARTICLES } from "@/data/insights";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const insightRoutes: MetadataRoute.Sitemap = INSIGHT_ARTICLES.map(
    (article) => ({
      url: `https://imejz-furniture.com/insight/${article.slug}/`,
      lastModified: new Date(article.updatedAt),
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  return [
    {
      url: "https://imejz-furniture.com/",
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://imejz-furniture.com/kitchen-set-tangerang-jakarta-barat/",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://imejz-furniture.com/lemari-wardrobe-custom/",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://imejz-furniture.com/furnitur-kantor-interior-custom/",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://imejz-furniture.com/insight/",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    ...insightRoutes,
    {
      url: "https://imejz-furniture.com/tentang/",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
