import React from "react";
import type { Product } from "@/types/database";
import { getProductSlug } from "@/lib/catalog";
import { SITE_URL, BRAND_INFO, PCSIR_LAB_REPORT } from "@/lib/site-config";

export default function ProductSchema({ products }: { products: Product[] }) {
  if (!products || products.length === 0) return null;

  const nextYear = new Date();
  nextYear.setFullYear(nextYear.getFullYear() + 1);
  const priceValidUntil = nextYear.toISOString().split("T")[0];

  const schemas = products.map((product) => {
    const primaryVariant = product.variants?.[0] || { size: "500g", price: 1400, in_stock: true };
    const productUrl = `${SITE_URL}/products/${getProductSlug(product)}`;

    const rawImages = product.images && product.images.length > 0 ? product.images : ["/products.jpg"];
    const absoluteImages = rawImages.map((img) =>
      img.startsWith("http") ? img : `${SITE_URL}${img.startsWith("/") ? "" : "/"}${img}`
    );

    const hasInStock = product.variants?.some((v) => v.in_stock) ?? true;
    const primarySize = primaryVariant.size || "Standard";

    return {
      "@context": "https://schema.org",
      "@type": "Product",
      "@id": `${productUrl}#product`,
      name: product.title,
      image: absoluteImages,
      description:
        product.description ||
        `100% pure raw wild multi-flower honey (${primarySize}), verified by PCSIR Laboratories Complex, Lahore (${PCSIR_LAB_REPORT.results.moistureContentPercent}% moisture, ${PCSIR_LAB_REPORT.results.sucroseContentPercent}% sucrose). Delivered across Pakistan via Cash on Delivery.`,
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
          name: "PCSIR Report Ref",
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
        "@type": "Offer",
        url: productUrl,
        priceCurrency: "PKR",
        price: String(primaryVariant.price),
        priceValidUntil,
        availability: hasInStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
        seller: {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: BRAND_INFO.legalName,
          url: SITE_URL,
        },
        shippingDetails: {
          "@type": "OfferShippingDetails",
          shippingRate: {
            "@type": "MonetaryAmount",
            value: "250",
            currency: "PKR",
          },
          shippingDestination: {
            "@type": "DefinedRegion",
            addressCountry: "PK",
          },
          deliveryTime: {
            "@type": "ShippingDeliveryTime",
            handlingTime: {
              "@type": "QuantitativeValue",
              minValue: 0,
              maxValue: 1,
              unitCode: "DAY",
            },
            transitTime: {
              "@type": "QuantitativeValue",
              minValue: 2,
              maxValue: 4,
              unitCode: "DAY",
            },
          },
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
