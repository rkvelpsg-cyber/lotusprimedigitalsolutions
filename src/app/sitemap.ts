import type { MetadataRoute } from "next";

const baseUrl = "https://www.lotusprimedigitalsolutions.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/contact",
    "/services/website-development",
    "/services/ai-solutions",
    "/services/mobile-app-development",
    "/services/office-automation",
    "/services/digital-marketing",
    "/services/social-media-management",
    "/services/cloud-solutions",
    "/services/crm-solutions",
    "/services/ecommerce-development",
    "/services/digital-transformation",
  ];
  return [...paths.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  })), {
    url: "https://lotusprimedigitalsolutions.com/lotus-fashion-ai",
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }];
}
