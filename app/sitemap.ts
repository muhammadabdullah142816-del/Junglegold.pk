import { MetadataRoute } from "next";
import { fetchProducts } from "@/lib/api";
import { BLOG_ARTICLES, getProductSlug } from "@/lib/catalog";
import { SITE_URL } from "@/lib/site-config";
import type { Product } from "@/types/database";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL;

  let products: Product[] = [];
  try {
    products = await fetchProducts();
  } catch (err) {
    console.error("Sitemap fetchProducts error:", err);
  }

  const productUrls: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${baseUrl}/products/${getProductSlug(product)}`,
    lastModified: new Date(product.created_at || Date.now()),
    changeFrequency: "weekly" as const,
    priority: 0.9,
    images: product.images?.length
      ? product.images.map((img) =>
          img.startsWith("http") ? img : `${baseUrl}${img.startsWith("/") ? "" : "/"}${img}`
        )
      : [`${baseUrl}/products.jpg`],
  }));

  const blogUrls: MetadataRoute.Sitemap = BLOG_ARTICLES.map((post, idx) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "weekly" as const,
    priority: idx === 0 ? 0.95 : 0.85,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-25"),
      changeFrequency: "daily" as const,
      priority: 1.0,
      images: [
        `${baseUrl}/hero-jar.jpg`,
        `${baseUrl}/brand-logo.png`,
        `${baseUrl}/harvest.jpg`,
      ],
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date("2026-12-25"),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    ...blogUrls,
    ...productUrls,
    {
      url: `${baseUrl}/lab-reports`,
      lastModified: new Date("2026-12-25"),
      changeFrequency: "monthly" as const,
      priority: 0.95,
      images: [`${baseUrl}/pcsir-lab-report.jpg`],
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date("2026-12-25"),
      changeFrequency: "monthly" as const,
      priority: 0.85,
      images: [`${baseUrl}/brand-logo.png`],
    },
    {
      url: `${baseUrl}/legacy`,
      lastModified: new Date("2026-12-25"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [`${baseUrl}/harvest.jpg`],
    },
    {
      url: `${baseUrl}/team`,
      lastModified: new Date("2026-12-25"),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    },
  ];
}
