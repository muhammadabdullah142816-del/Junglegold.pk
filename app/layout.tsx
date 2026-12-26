import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import StickyMobileBar from "@/components/StickyMobileBar";
import HoneyBackground from "@/components/HoneyBackground";
import { SITE_URL, GTM_CONTAINER_ID, BRAND_INFO } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "100% Pure Raw Wild Multi-Flower Honey in Pakistan | PCSIR Lab Certified — Jungle Gold",
    template: "%s | Jungle Gold — Pure Honey in Pakistan",
  },
  description:
    "Buy 100% pure raw wild multi-flower honey in Pakistan (125g Rs. 400 to 1kg Rs. 2,800). Cold-extracted from Margalla, Swat & Skardu blossoms. PCSIR Lahore lab certified (17.2% moisture, 2.4% sucrose) with nationwide Leopards COD & Rs. 50,000 purity guarantee.",
  keywords: [
    "honey in Pakistan",
    "pure honey in Pakistan",
    "raw honey in Pakistan",
    "best honey in Pakistan",
    "original honey in Pakistan",
    "pure honey price in Pakistan",
    "honey price in Pakistan",
    "buy honey online Pakistan",
    "organic honey in Pakistan",
    "wild jungle honey Pakistan",
    "wild multi flower honey Pakistan",
    "pure raw honey Lahore",
    "pure raw honey Karachi",
    "natural honey Islamabad",
    "natural honey delivery Pakistan",
    "Jungle Gold honey",
    "Razzaq Pansar Store raw honey",
    "PCSIR certified honey Pakistan",
    "شہد پاکستان",
    "خالص شہد پاکستان",
    "قدرتی شہد جنگل",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Jungle Gold — 100% Pure Raw Wild Multi-Flower Honey Pakistan | PCSIR Lab Certified",
    description:
      "Unfiltered, unpasteurized organic raw wild multi-flower honey. PCSIR Lahore lab certified (17.2% moisture, 2.4% sucrose). Rs. 50,000 purity guarantee & nationwide Leopards Courier COD.",
    url: SITE_URL,
    siteName: "Jungle Gold Pure Raw Honey Pakistan",
    images: [
      {
        url: `${SITE_URL}/brand-logo.png`,
        width: 1200,
        height: 630,
        alt: "Jungle Gold Pure Raw Jungle Honey Pakistan — PCSIR Lab Certified",
        type: "image/png",
      },
      {
        url: `${SITE_URL}/hero-jar.jpg`,
        width: 1200,
        height: 630,
        alt: "Jungle Gold wild honey jar — 100% pure raw multi-flower honey Pakistan",
      },
    ],
    locale: "en_PK",
    type: "website",
    countryName: "Pakistan",
    emails: [BRAND_INFO.email],
    phoneNumbers: [BRAND_INFO.phone],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jungle Gold — 100% Pure Raw Wild Multi-Flower Honey Pakistan",
    description:
      "Unfiltered, unpasteurized raw wild multi-flower honey. PCSIR certified, Rs. 50,000 purity guarantee & Leopards Courier COD across Pakistan.",
    images: [`${SITE_URL}/hero-jar.jpg`],
  },
  verification: {
    google: "google0ccaa1cfd930e732",
  },
  icons: {
    icon: [
      { url: "/brand-logo.png", type: "image/png", sizes: "512x512" },
      { url: "/brand-logo.png", type: "image/png", sizes: "192x192" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/brand-logo.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/brand-logo.png",
  },
  category: "food",
  classification: "Organic Food > Honey",
  other: {
    "msvalidate.01": "junglegold-bing-verify",
    "rating": "General",
    "revisit-after": "7 days",
    "language": "English",
    "target": "all",
    "HandheldFriendly": "True",
    "MobileOptimized": "320",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "apple-mobile-web-app-title": "Jungle Gold Honey",
    "application-name": "Jungle Gold",
    "theme-color": "#1a2e1a",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-PK">
      <head>
        {/* Geo tags */}
        <meta name="geo.region" content="PK" />
        <meta name="geo.placename" content="Pakistan" />
        <meta name="geo.position" content="32.5742;74.0754" />
        <meta name="ICBM" content="32.5742, 74.0754" />
        <meta name="geo.country" content="PK" />

        {/* DNS prefetch to Supabase storage for product image loads */}
        <link rel="dns-prefetch" href="https://jaqvvehsroxfvdavqdvy.supabase.co" />
      </head>
      <body className="pb-28 md:pb-0 bg-forest text-cream min-h-screen relative overflow-x-hidden">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_CONTAINER_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Script id="gtm-bootstrap" strategy="lazyOnload">
          {`
            (function(){
              var loaded = false;
              function loadGtm() {
                if (loaded) return;
                loaded = true;
                window.dataLayer = window.dataLayer || [];
                function gtag(){window.dataLayer.push(arguments);}
                gtag('js', new Date());
                window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
                var s = document.createElement('script');
                s.async = true;
                s.src = 'https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}';
                document.head.appendChild(s);
              }
              ['pointerdown','keydown','scroll','touchstart'].forEach(function(ev){
                window.addEventListener(ev, loadGtm, { once: true, passive: true });
              });
              setTimeout(loadGtm, 3500);
            })();
          `}
        </Script>
        <HoneyBackground />
        <CartProvider>
          <div className="relative z-10">{children}</div>
          <StickyMobileBar />
        </CartProvider>
      </body>
    </html>
  );
}

