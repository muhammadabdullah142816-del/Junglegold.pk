import React from "react";
import type { Product } from "@/types/database";
import { SITE_URL, BRAND_INFO, PCSIR_LAB_REPORT } from "@/lib/site-config";

export default function ProductSchema({ products }: { products: Product[] }) {
  if (!products || products.length === 0) return null;

  const nextYear = new Date();
  nextYear.setFullYear(nextYear.getFullYear() + 1);
  const priceValidUntil = nextYear.toISOString().split("T")[0];

  const schemas = products.map((product) => {
    const minPrice = product.variants?.length
      ? Math.min(...product.variants.map((v) => v.price))
      : 350;
    const maxPrice = product.variants?.length
      ? Math.max(...product.variants.map((v) => v.price))
      : 2800;

    const rawImages = product.images && product.images.length > 0 ? product.images : ["/products.jpg"];
    const absoluteImages = rawImages.map((img) =>
      img.startsWith("http") ? img : `${SITE_URL}${img.startsWith("/") ? "" : "/"}${img}`
    );

    const hasInStock = product.variants?.some((v) => v.in_stock) ?? true;
    const primarySize = product.variants?.[0]?.size || "Standard";

    return {
      "@context": "https://schema.org",
      "@type": "Product",
      "@id": `${SITE_URL}/#product-${product.id}`,
      name: product.title,
      image: absoluteImages,
      description:
        product.description ||
        `100% pure raw wild multi-flower honey (${primarySize}), verified by PCSIR Laboratories Complex, Lahore (${PCSIR_LAB_REPORT.results.moistureContentPercent}% moisture, ${PCSIR_LAB_REPORT.results.sucroseContentPercent}% sucrose). Delivered across Pakistan via Leopards Courier.`,
      sku: `JG-${product.id.replace(/[^a-zA-Z0-9]/g, "").substring(0, 8).toUpperCase()}`,
      mpn: `JUNGLEGOLD-${product.id.replace(/[^a-zA-Z0-9]/g, "").substring(0, 6).toUpperCase()}`,
      brand: {
        "@type": "Brand",
        name: BRAND_INFO.name,
      },
      category: "Organic Food > Honey & Sweeteners > Raw Honey",
      additionalProperty: [
        {
          "@type": "PropertyValue",
          name: "PCSIR Report No.",
          value: PCSIR_LAB_REPORT.reportNo,
        },
        {
          "@type": "PropertyValue",
          name: "Moisture Content",
          value: `${PCSIR_LAB_REPORT.results.moistureContentPercent}%`,
        },
        {
          "@type": "PropertyValue",
          name: "Sucrose Content",
          value: `${PCSIR_LAB_REPORT.results.sucroseContentPercent}%`,
        },
      ],
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "PKR",
        lowPrice: minPrice,
        highPrice: maxPrice,
        priceValidUntil,
        offerCount: product.variants?.length || 1,
        availability: hasInStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
        url: `${SITE_URL}/#products`,
        seller: {
          "@type": "Organization",
          name: BRAND_INFO.legalName,
        },
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: BRAND_INFO.verifiedReviews.ratingValue,
        reviewCount: BRAND_INFO.verifiedReviews.reviewCount,
        bestRating: "5",
        worstRating: "1",
      },
    };
  });

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
    />
  );
}
