"use client";

import { SITE_URL, BRAND_INFO } from "@/lib/site-config";

export default function WebsiteSchema() {
  const baseUrl = SITE_URL;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: BRAND_INFO.name,
      alternateName: ["Jungle Gold Pakistan", "JungleGold", "جنگل گولڈ", "Jungle Gold Raw Honey"],
      description:
        "100% pure raw wild multi-flower honey in Pakistan. PCSIR Lahore lab certified with nationwide Leopards Courier Cash on Delivery and Rs. 50,000 purity guarantee.",
      inLanguage: "en-PK",
      publisher: {
        "@id": `${baseUrl}/#organization`,
      },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${baseUrl}/#products?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
        { "@type": "ListItem", position: 2, name: "Products", item: `${baseUrl}/#products` },
        { "@type": "ListItem", position: 3, name: "PCSIR Lab Reports", item: `${baseUrl}/lab-reports` },
        { "@type": "ListItem", position: 4, name: "About Us", item: `${baseUrl}/about` },
        { "@type": "ListItem", position: 5, name: "Our Legacy", item: `${baseUrl}/legacy` },
        { "@type": "ListItem", position: 6, name: "Our Team", item: `${baseUrl}/team` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${baseUrl}/#webpage`,
      url: baseUrl,
      name: "Jungle Gold — 100% Pure Raw Wild Multi-Flower Honey in Pakistan",
      isPartOf: { "@id": `${baseUrl}/#website` },
      about: { "@id": `${baseUrl}/#organization` },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "h2", ".speakable"],
      },
      inLanguage: "en-PK",
      datePublished: "2026-08-18",
      dateModified: new Date().toISOString().split("T")[0],
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
