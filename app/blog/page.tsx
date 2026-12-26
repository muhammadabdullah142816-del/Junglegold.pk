import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ArrowRight, FlaskConical } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BLOG_ARTICLES } from "@/lib/catalog";
import { BRAND_INFO, SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Pure Honey Knowledge Hub & Guides (Pakistan 2026)",
  description:
    "Lab-verified guides on pure raw honey in Pakistan: PCSIR & HBRI test standards, Wild Forest vs. Sidr comparisons, winter crystallization science, and 2026 honey prices.",
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
  openGraph: {
    title: `Pure Honey Knowledge Hub | ${BRAND_INFO.name}`,
    description:
      "Read evidence-based guides on PCSIR honey testing, pure honey pricing in Pakistan, and cold-extracted raw wild forest honey.",
    url: `${SITE_URL}/blog`,
    siteName: BRAND_INFO.name,
    locale: "en_PK",
    type: "website",
  },
};

export default function BlogIndexPage() {
  const [pillar, ...clusters] = BLOG_ARTICLES;

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-forest pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <nav aria-label="Breadcrumb" className="text-xs text-cream/60 mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gold font-medium">Blog &amp; Buying Guides</span>
          </nav>

          <header className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-gold bg-gold/10 border border-gold/25 mb-4">
              <BookOpen size={13} /> Jungle Gold Purity Library
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-cream mb-4 leading-tight">
              Pure Raw Honey Guides for Pakistan
            </h1>
            <p className="text-cream/75 text-sm sm:text-base leading-relaxed">
              Independent laboratory benchmarks, botanical honey comparisons, and transparent 2026 market pricing backed by{" "}
              <strong className="text-gold">{BRAND_INFO.parentOrganization}</strong> ({BRAND_INFO.addressLine}, est. {BRAND_INFO.foundingYear}).
            </p>
          </header>

          {/* Featured Pillar Guide */}
          <section className="mb-12">
            <Link
              href={`/blog/${pillar.slug}`}
              className="block glass-card-dark p-6 sm:p-8 rounded-2xl border border-gold/35 hover:border-gold transition-all group"
            >
              <div className="flex flex-wrap items-center gap-2 mb-3 text-xs">
                <span className="bg-gold text-forest font-black uppercase px-2.5 py-0.5 rounded-full">
                  {pillar.category}
                </span>
                <span className="text-cream/55">{pillar.readingTime}</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-cream group-hover:text-gold transition-colors mb-3">
                {pillar.title}
              </h2>
              <p className="text-cream/75 text-sm sm:text-base leading-relaxed mb-4">
                {pillar.description}
              </p>
              <span className="inline-flex items-center gap-1.5 text-gold text-sm font-bold">
                Read Complete 2026 Buying Guide <ArrowRight size={15} />
              </span>
            </Link>
          </section>

          {/* Cluster Articles */}
          <section>
            <h2 className="font-serif text-2xl font-bold text-cream mb-6">
              Supporting Research &amp; Lab Guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {clusters.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="glass-card p-6 rounded-2xl border border-gold/20 hover:border-gold/50 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-gold/80 mb-2">
                      <span className="font-semibold uppercase tracking-wider">{post.category}</span>
                      <span className="text-cream/45">{post.readingTime}</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-cream group-hover:text-gold transition-colors mb-2">
                      {post.title}
                    </h3>
                    <p className="text-cream/70 text-xs sm:text-sm leading-relaxed mb-4">
                      {post.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-gold text-xs font-bold">
                    Read Article <ArrowRight size={13} />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-14 glass-card p-6 rounded-2xl border border-gold/25 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <FlaskConical size={22} className="text-gold flex-shrink-0" />
              <div>
                <p className="font-serif font-bold text-cream text-base">
                  Verify Our Official PCSIR Laboratories Complex, Lahore Report
                </p>
                <p className="text-cream/65 text-xs">
                  17.2% Moisture &bull; 2.4% Sucrose &bull; Rs. 50,000 Purity Guarantee
                </p>
              </div>
            </div>
            <Link
              href="/lab-reports"
              className="min-h-[48px] bg-gradient-to-r from-amber-400 to-yellow-500 text-stone-950 font-black px-5 py-3 rounded-xl text-xs sm:text-sm inline-flex items-center gap-2 whitespace-nowrap"
            >
              Inspect Lab Report <ArrowRight size={15} />
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
