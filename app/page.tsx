import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import AuthenticityBlock from "@/components/AuthenticityBlock";
import PcsirLabReportSection from "@/components/PcsirLabReportSection";
import HoneyInPakistanGuide from "@/components/HoneyInPakistanGuide";
import LegacySection from "@/components/LegacySection";
import SocialProof from "@/components/SocialProof";
import Footer from "@/components/Footer";
import { fetchProducts } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function Home() {
  const initialProducts = await fetchProducts();

  return (
    <>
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
        <LegacySection />
        <div className="gold-divider" />
        <SocialProof />
      </main>
      <Footer />
    </>
  );
}
