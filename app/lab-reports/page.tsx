import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PcsirLabReportSection from "@/components/PcsirLabReportSection";
import { SITE_URL, PCSIR_LAB_REPORT } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "PCSIR Lab Test Report (17.2% Moisture, 2.4% Sucrose) — Jungle Gold Honey",
  description: `Official PCSIR Laboratories Complex, Lahore test report (${PCSIR_LAB_REPORT.reportNo}, Sr. No. ${PCSIR_LAB_REPORT.srNo}) for Jungle Gold Wild Forest Multi-Flower Honey: 17.2% moisture, 2.4% sucrose, authentic pure honey confirmed.`,
  keywords: [
    "PCSIR honey lab report Pakistan",
    "PCSIR tested honey Jungle Gold",
    "pure honey moisture sucrose report Pakistan",
    "ACRC/P&P/572/11/2021",
    "PPA-132 honey test",
  ],
  alternates: {
    canonical: `${SITE_URL}/lab-reports`,
  },
  openGraph: {
    title: "PCSIR Lab Test Report — Jungle Gold Pure Wild Multi-Flower Honey",
    description:
      "Verified PCSIR Lahore chemical analysis: 17.2% moisture, 2.4% sucrose, Authentic Pure Multi-Flower Honey Confirmed.",
    url: `${SITE_URL}/lab-reports`,
    siteName: "Jungle Gold Pure Raw Honey Pakistan",
    images: [
      {
        url: `${SITE_URL}${PCSIR_LAB_REPORT.certificateImage}`,
        width: 1000,
        height: 1330,
        alt: `PCSIR Lab Report ${PCSIR_LAB_REPORT.srNo} — Jungle Gold Honey`,
      },
    ],
    locale: "en_PK",
    type: "article",
  },
};

export default function LabReportsPage() {
  const reportSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "Official PCSIR Lab Test Report — Jungle Gold Pure Wild Multi-Flower Honey",
    description: `Independent laboratory verification from ${PCSIR_LAB_REPORT.labName} confirming ${PCSIR_LAB_REPORT.results.purityStatus} with ${PCSIR_LAB_REPORT.results.moistureContentPercent}% moisture and ${PCSIR_LAB_REPORT.results.sucroseContentPercent}% sucrose.`,
    url: `${SITE_URL}/lab-reports`,
    image: `${SITE_URL}${PCSIR_LAB_REPORT.certificateImage}`,
    datePublished: "2026-12-01",
    author: {
      "@type": "Organization",
      name: "PCSIR Laboratories Complex, Lahore",
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reportSchema) }}
      />
      <Navbar />
      <main className="pt-20 min-h-screen bg-forest pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <nav aria-label="Breadcrumb" className="text-xs text-cream/55">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-gold transition-colors">
                  Home
                </Link>
              </li>
              <li className="text-cream/30">/</li>
              <li className="text-gold font-medium">PCSIR Lab Reports</li>
            </ol>
          </nav>
        </div>
        <PcsirLabReportSection standalonePage />
      </main>
      <Footer />
    </>
  );
}
