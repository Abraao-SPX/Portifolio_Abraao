import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://abraao-dev.tech/",
      lastModified: new Date("2026-12-25"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
