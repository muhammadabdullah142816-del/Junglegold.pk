import { SITE_URL, BRAND_INFO } from "@/lib/site-config";

export default function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#parent-organization`,
        name: BRAND_INFO.parentOrganization,
        foundingDate: BRAND_INFO.foundingYear,
        address: {
          "@type": "PostalAddress",
          streetAddress: BRAND_INFO.addressLine,
          addressLocality: BRAND_INFO.city,
          addressRegion: BRAND_INFO.region,
          addressCountry: BRAND_INFO.country,
        },
        description:
          "Razzaq Pansar Store, Gujrat, Punjab, Pakistan (est. 1995) — parent entity behind Jungle Gold Honey Pakistan.",
      },
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": `${SITE_URL}/#organization`,
        name: BRAND_INFO.legalName,
        alternateName: ["Jungle Gold", "Jungle Gold Raw Honey Pakistan", "جنگل گولڈ شہد"],
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/brand-logo.png`,
          width: 512,
          height: 512,
        },
        image: [
          `${SITE_URL}/brand-logo.png`,
          `${SITE_URL}/hero-jar.jpg`,
          `${SITE_URL}/harvest.jpg`,
          `${SITE_URL}/pcsir-lab-report.jpg`,
        ],
        description:
          "Jungle Gold Honey Pakistan (parent entity: Razzaq Pansar Store, Gujrat, Punjab, Pakistan, est. 1995) supplies 100% pure, unpasteurized Wild Forest honey verified by PCSIR Laboratories Complex, Lahore with nationwide Cash on Delivery (2–4 days) and Rs. 50,000 Purity Guarantee.",
        telephone: BRAND_INFO.phone,
        email: BRAND_INFO.email,
        foundingDate: BRAND_INFO.foundingYear,
        address: {
          "@type": "PostalAddress",
          streetAddress: BRAND_INFO.addressLine,
          addressLocality: BRAND_INFO.city,
          addressRegion: BRAND_INFO.region,
          addressCountry: BRAND_INFO.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: "32.5742",
          longitude: "74.0754",
        },
        hasMap: "https://maps.google.com/?q=Gujrat,Punjab,Pakistan",
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:00",
            closes: "22:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Sunday"],
            opens: "10:00",
            closes: "20:00",
          },
        ],
        parentOrganization: {
          "@id": `${SITE_URL}/#parent-organization`,
        },
        sameAs: [...BRAND_INFO.socialLinks],
        areaServed: "Pakistan",
        priceRange: "PKR 400 - PKR 2,800",
        paymentAccepted: "Cash on Delivery (COD), Online Bank Transfer",
        currenciesAccepted: "PKR",
        knowsAbout: [
          "Pure Raw Wild Multi-Flower Honey",
          "PCSIR & HBRI Honey Testing Standards",
          "Razzaq Pansar Store Gujrat Heritage",
          "Nationwide Cash on Delivery Honey Pakistan",
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: BRAND_INFO.verifiedReviews.ratingValue,
          reviewCount: BRAND_INFO.verifiedReviews.reviewCount,
          bestRating: "5",
          worstRating: "1",
        },
        slogan: "خالص شہد — براہ راست جنگل سے (Pure Honey — Direct from the Forest)",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
