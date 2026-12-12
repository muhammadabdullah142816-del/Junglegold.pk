import { SITE_URL, BRAND_INFO } from "@/lib/site-config";

export default function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#organization`,
    name: BRAND_INFO.legalName,
    alternateName: ["Jungle Gold", "جنگل گولڈ شہد"],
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
      "Pakistan's producer of 100% pure raw wild multi-flower honey verified by PCSIR Laboratories Complex, Lahore (17.2% moisture, 2.4% sucrose). Backed by the 1995 Razzaq Pansar Store legacy in Gujrat, Punjab with nationwide Leopards Courier Cash on Delivery and a Rs. 50,000 purity guarantee.",
    telephone: BRAND_INFO.phone,
    email: BRAND_INFO.email,
    foundingDate: BRAND_INFO.foundingYear,
    foundingLocation: {
      "@type": "Place",
      name: `${BRAND_INFO.city}, ${BRAND_INFO.region}, Pakistan`,
    },
    address: {
      "@type": "PostalAddress",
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
      "@type": "Organization",
      name: BRAND_INFO.parentOrganization,
      description:
        "A trusted authority in authentic herbal, natural, and traditional wellness products in Pakistan since 1995.",
    },
    sameAs: [...BRAND_INFO.socialLinks],
    areaServed: [
      { "@type": "Country", name: "Pakistan" },
      { "@type": "City", name: "Lahore" },
      { "@type": "City", name: "Karachi" },
      { "@type": "City", name: "Islamabad" },
      { "@type": "City", name: "Rawalpindi" },
      { "@type": "City", name: "Peshawar" },
      { "@type": "City", name: "Gujrat" },
      { "@type": "City", name: "Faisalabad" },
      { "@type": "City", name: "Multan" },
      { "@type": "City", name: "Quetta" },
      { "@type": "City", name: "Hyderabad" },
      { "@type": "City", name: "Sialkot" },
    ],
    priceRange: "PKR 350 - PKR 2,800",
    paymentAccepted: "Cash on Delivery (COD), Online Bank Transfer",
    currenciesAccepted: "PKR",
    knowsAbout: [
      "Pure Raw Wild Multi-Flower Honey",
      "Unpasteurized Organic Honey Pakistan",
      "PCSIR Lab Tested Raw Honey (Ref PPA-132)",
      "Razzaq Pansar Store Traditional Wellness",
      "Leopards Courier Cash on Delivery Honey Pakistan",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BRAND_INFO.verifiedReviews.ratingValue,
      reviewCount: BRAND_INFO.verifiedReviews.reviewCount,
      bestRating: "5",
      worstRating: "1",
    },
    award: "Rs. 50,000 Purity Guarantee — 100% Refund + Compensation if independent lab finds adulteration",
    slogan: "خالص شہد — براہ راست جنگل سے (Pure Honey — Direct from the Forest)",
    keywords:
      "pure raw honey Pakistan, wild multi-flower honey Pakistan, PCSIR certified honey, buy honey online Pakistan, Leopards COD honey",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
