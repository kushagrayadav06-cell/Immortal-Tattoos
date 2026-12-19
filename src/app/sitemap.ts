import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date("2026-12-19T00:00:00.000Z");

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${siteUrl}/images/brand/og-immortal.png`,
        `${siteUrl}/images/brand/immortal-logo.png`,
        `${siteUrl}/images/studio/studio-philosophy.jpg`,
      ],
    },
    {
      url: `${siteUrl}/tattoo-removal`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        `${siteUrl}/images/removal/portrait-tattooed.jpg`,
        `${siteUrl}/images/removal/portrait-clean.jpg`,
      ],
    },
  ];
}
