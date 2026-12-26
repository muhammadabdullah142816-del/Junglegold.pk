import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import AuthenticityBlock from "@/components/AuthenticityBlock";
import PcsirLabReportSection from "@/components/PcsirLabReportSection";
import HoneyInPakistanGuide from "@/components/HoneyInPakistanGuide";
import LegacySection from "@/components/LegacySection";
import SocialProof from "@/components/SocialProof";
import Footer from "@/components/Footer";
import OrganizationSchema from "@/components/schema/OrganizationSchema";
import WebsiteSchema from "@/components/schema/WebsiteSchema";
import ProductSchema from "@/components/schema/ProductSchema";
import { fetchProducts, fetchLegacyMilestones } from "@/lib/api";
import { SITE_URL } from "@/lib/site-config";

export const revalidate = 300;

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_URL,
    languages: {
      "en-pk": SITE_URL,
      "x-default": SITE_URL,
    },
  },
};

export default async function Home() {
  const [initialProducts, initialMilestones] = await Promise.all([
    fetchProducts(),
    fetchLegacyMilestones(),
  ]);

  return (
    <>
      <OrganizationSchema />
      <WebsiteSchema />
      <ProductSchema products={initialProducts} />
      <Navbar />
      <main className="pt-16">
        <HeroSection />
        <div className="gold-divider" />
        <ProductGrid initialProducts={initialProducts} />
        <div className="gold-divider" />
        <AuthenticityBlock />
        <div className="gold-divider" />
        <PcsirLabReportSection />
        <div className="gold-divider" />
        <HoneyInPakistanGuide products={initialProducts} />
        <div className="gold-divider" />
        <LegacySection milestones={initialMilestones} />
        <div className="gold-divider" />
        <SocialProof />
      </main>
      <Footer />
    </>
  );
}
