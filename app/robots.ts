import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_URL;

  return {
    rules: [
      // Main rule: allow all public pages, block admin and raw API
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/", "/_next/"],
      },
      // AI/GEO bots — allow everything including /api/keepalive for context
      {
        userAgent: [
          "GPTBot",
          "PerplexityBot",
          "ClaudeBot",
          "Google-Extended",
          "Amazonbot",
          "anthropic-ai",
          "Bytespider",
          "CCBot",
          "ChatGPT-User",
          "cohere-ai",
          "Diffbot",
          "FacebookBot",
          "facebookexternalhit",
          "ImagesiftBot",
          "omgili",
          "omgilibot",
        ],
        allow: "/",
        disallow: ["/admin/"],
      },
      // Standard search engine bots — full access
      {
        userAgent: ["Googlebot", "Bingbot", "DuckDuckBot", "Applebot", "Yandex", "Baidu"],
        allow: "/",
        disallow: ["/admin/"],
        crawlDelay: 1,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
