import type { Product } from "@/types/database";

export interface BlogArticleSummary {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  category: string;
}

export const BLOG_ARTICLES: BlogArticleSummary[] = [
  {
    slug: "pure-raw-honey-pakistan-buying-guide",
    title: "Pure Raw Honey in Pakistan: Complete Lab-Verified Buying Guide (2026)",
    description:
      "How to verify 100% pure raw honey in Pakistan using PCSIR/HBRI standards, compare Wild Forest vs. Sidr prices, and order lab-tested honey via Cash on Delivery.",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-25",
    readingTime: "8 min read",
    category: "Pillar Buying Guide",
  },
  {
    slug: "sidr-vs-wild-forest-honey-pakistan",
    title: "Sidr (Beri) vs. Wild Forest Honey in Pakistan: Which One Should You Buy?",
    description:
      "Direct comparison of Sidr (Beri) honey and Wild Forest Multi-Flower honey in Pakistan — taste, harvest season, pollen profile, moisture, and pricing.",
    publishedAt: "2026-12-10",
    updatedAt: "2026-12-25",
    readingTime: "5 min read",
    category: "Honey Varieties",
  },
  {
    slug: "how-to-read-pcsir-hbri-honey-lab-report",
    title: "How to Read a PCSIR & HBRI Honey Lab Report in Pakistan",
    description:
      "Learn how to verify moisture (<20%), sucrose (<=5%), and HMF (<40 mg/kg) on Pakistani PCSIR and HBRI honey test certificates.",
    publishedAt: "2026-12-12",
    updatedAt: "2026-12-25",
    readingTime: "5 min read",
    category: "Lab Verification",
  },
  {
    slug: "why-pure-raw-honey-crystallizes-pakistan",
    title: "Why Pure Raw Honey Crystallizes in Pakistani Winters (And How to Fix It)",
    description:
      "Why real unheated honey crystallizes during Pakistani winters, why fake syrup stays runny, and how to gently warm crystallized honey under 40°C.",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-25",
    readingTime: "4 min read",
    category: "Purity Science",
  },
  {
    slug: "pure-honey-price-pakistan-2026",
    title: "Pure Honey Price in Pakistan (2026 Market Breakdown by Weight & Origin)",
    description:
      "Complete 2026 price breakdown for pure raw honey in Pakistan across 125g, 250g, 500g, and 1kg jars, plus courier COD charges and purity guarantees.",
    publishedAt: "2026-12-18",
    updatedAt: "2026-12-25",
    readingTime: "5 min read",
    category: "Market Pricing",
  },
];

export function getProductSlug(product: Pick<Product, "id" | "title" | "variants">): string {
  const size = product.variants?.[0]?.size?.trim() || "";
  const combined = size && !product.title.toLowerCase().includes(size.toLowerCase())
    ? `${product.title} ${size}`
    : product.title;

  const baseSlug = combined
    .toLowerCase()
    .replace(/—|–/g, "-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return baseSlug || product.id;
}

export function findProductBySlug(products: Product[], slug: string): Product | undefined {
  const clean = slug.trim().toLowerCase();
  return products.find(
    (p) => getProductSlug(p) === clean || p.id.toLowerCase() === clean
  );
}
