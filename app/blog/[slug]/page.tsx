import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MessageCircle, ShoppingBag, ShieldCheck, FlaskConical } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SafeImage from "@/components/SafeImage";
import { BLOG_CONTENT_BY_SLUG } from "@/lib/blog-data";
import { BLOG_ARTICLES } from "@/lib/catalog";
import { ACTIVE_HONEY_PRICES, BRAND_INFO, PCSIR_LAB_REPORT, SITE_URL } from "@/lib/site-config";

export async function generateStaticParams() {
  return BLOG_ARTICLES.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = BLOG_CONTENT_BY_SLUG[slug];

  if (!article) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: false },
    };
  }

  const canonicalUrl = `${SITE_URL}/blog/${article.slug}`;
  const absImg = `${SITE_URL}${article.heroImage}`;

  return {
    title: article.title,
    description: article.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: article.title,
      description: article.metaDescription,
      url: canonicalUrl,
      siteName: BRAND_INFO.name,
      images: [{ url: absImg, width: 1200, height: 630, alt: article.heroAlt }],
      locale: "en_PK",
      type: "article",
    },
  };
}

function SxoActionStrip({ label }: { label: string }) {
  const waUrl = `https://api.whatsapp.com/send?phone=${BRAND_INFO.whatsappNumber}&text=${encodeURIComponent(
    "Assalam-o-Alaikum Jungle Gold! I read your Pure Honey Buying Guide and want to order Wild Forest honey via Cash on Delivery."
  )}`;

  return (
    <div className="my-8 glass-card-dark p-5 rounded-2xl border border-gold/30 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
      <div>
        <p className="font-serif font-bold text-cream text-base sm:text-lg">{label}</p>
        <p className="text-cream/65 text-xs sm:text-sm">
          Rs. 400 (125g) &bull; Rs. 700 (250g) &bull; Rs. 1,400 (500g) &bull; Rs. 2,800 (1kg) &bull; Rs. 50,000 Purity Guarantee
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-2.5 flex-shrink-0">
        <Link
          href="/#products"
          className="min-h-[48px] px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-stone-950 font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap"
        >
          <ShoppingBag size={16} />
          <span>Order Cash on Delivery</span>
        </Link>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[48px] px-5 py-3 rounded-xl bg-green-700 hover:bg-green-600 text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
        >
          <MessageCircle size={16} />
          <span>WhatsApp Order</span>
        </a>
      </div>
    </div>
  );
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = BLOG_CONTENT_BY_SLUG[slug];

  if (!article) {
    notFound();
  }

  const canonicalUrl = `${SITE_URL}/blog/${article.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    image: `${SITE_URL}${article.heroImage}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    author: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: BRAND_INFO.legalName,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: BRAND_INFO.legalName,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/brand-logo.png`,
      },
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <main className="pt-20 min-h-screen bg-forest pb-20">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <nav aria-label="Breadcrumb" className="text-xs text-cream/60 mb-6 flex items-center gap-2 flex-wrap">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-gold transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-gold font-medium truncate max-w-[260px] sm:max-w-none">{article.title}</span>
          </nav>

          {/* Header & Answer-First Direct Block */}
          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-3 text-xs text-gold mb-3">
              <span className="px-3 py-1 rounded-full bg-gold/15 border border-gold/30 font-bold uppercase tracking-wider">
                {article.category}
              </span>
              <span className="text-cream/55">Updated {article.updatedAt}</span>
              <span className="text-cream/55">&bull; {article.readingTime}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-cream leading-tight mb-5">
              {article.title}
            </h1>

            {/* Direct Answer Immediately Under H1 (40-60 words) */}
            <div className="glass-card-dark p-5 sm:p-6 rounded-2xl border-l-4 border-l-gold border border-gold/25 mb-6 speakable">
              <p className="text-xs font-bold uppercase tracking-widest text-gold mb-1.5">
                Quick Answer
              </p>
              <p className="text-cream/90 text-sm sm:text-base leading-relaxed">
                {article.directAnswer}
              </p>
            </div>

            {/* Above-the-fold SXO CTA */}
            <SxoActionStrip label="Order Lab-Verified Raw Honey (Cash on Delivery)" />

            <div className="relative w-full h-56 sm:h-80 rounded-2xl overflow-hidden border border-gold/25">
              <SafeImage
                src={article.heroImage}
                fallbackSrc="/products.jpg"
                alt={article.heroAlt}
                fill
                quality={60}
                sizes="(max-width: 640px) 384px, 850px"
                className="object-cover"
              />
            </div>
          </header>

          {/* Article Body Sections */}
          <div className="space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-cream border-b border-gold/20 pb-2">
                  {section.heading}
                </h2>
                <p className="text-cream/90 text-sm sm:text-base font-medium leading-relaxed">
                  {section.leadSentence}
                </p>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-cream/75 text-sm sm:text-base leading-relaxed">
                    {p}
                  </p>
                ))}

                {section.subsections && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    {section.subsections.map((sub) => (
                      <div key={sub.heading} className="glass-card p-5 rounded-2xl border border-gold/20 space-y-2">
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-gold">
                          {sub.heading}
                        </h3>
                        <p className="text-cream/90 text-xs sm:text-sm font-medium leading-relaxed">
                          {sub.leadSentence}
                        </p>
                        {sub.paragraphs.map((sp, sidx) => (
                          <p key={sidx} className="text-cream/70 text-xs sm:text-sm leading-relaxed">
                            {sp}
                          </p>
                        ))}
                      </div>
                    ))}
                  </div>
                )}

                {section.showLabStandardsTable && (
                  <div className="glass-card-dark p-5 rounded-2xl border border-gold/25 overflow-x-auto">
                    <h3 className="font-serif text-lg font-bold text-cream mb-3 flex items-center gap-2">
                      <FlaskConical size={18} className="text-gold" />
                      <span>PCSIR &amp; HBRI Honey Lab Standards vs. Jungle Gold Results</span>
                    </h3>
                    <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[460px]">
                      <thead>
                        <tr className="border-b border-gold/25 text-gold uppercase text-[11px]">
                          <th scope="col" className="py-2.5 pr-3">Parameter</th>
                          <th scope="col" className="py-2.5 px-3">PCSIR / HBRI Benchmark</th>
                          <th scope="col" className="py-2.5 px-3">Jungle Gold ({PCSIR_LAB_REPORT.refCode})</th>
                          <th scope="col" className="py-2.5 pl-3">Verification Meaning</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 text-cream/80">
                        <tr>
                          <th scope="row" className="py-3 pr-3 font-semibold text-cream">Moisture Content</th>
                          <td className="py-3 px-3">&lt; 20%</td>
                          <td className="py-3 px-3 font-bold text-gold">{PCSIR_LAB_REPORT.results.moistureContentPercent}%</td>
                          <td className="py-3 pl-3">Sealed, mature, fermentation-resistant harvest</td>
                        </tr>
                        <tr>
                          <th scope="row" className="py-3 pr-3 font-semibold text-cream">Sucrose Level</th>
                          <td className="py-3 px-3">&lt;= 5%</td>
                          <td className="py-3 px-3 font-bold text-gold">{PCSIR_LAB_REPORT.results.sucroseContentPercent}%</td>
                          <td className="py-3 pl-3">Zero cane sugar or invert-syrup dilution</td>
                        </tr>
                        <tr>
                          <th scope="row" className="py-3 pr-3 font-semibold text-cream">HMF (Heat Index)</th>
                          <td className="py-3 px-3">&lt; 40 mg/kg</td>
                          <td className="py-3 px-3 font-bold text-gold">Cold-extracted (&lt; 40°C)</td>
                          <td className="py-3 pl-3">Live enzymes preserved, no pasteurization</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}

                {section.showComparisonTable && (
                  <div className="glass-card-dark p-5 rounded-2xl border border-gold/25 overflow-x-auto">
                    <h3 className="font-serif text-lg font-bold text-cream mb-3">
                      Comparison: Wild Forest vs. Sidr (Beri) vs. Acacia Honey in Pakistan
                    </h3>
                    <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[520px]">
                      <thead>
                        <tr className="border-b border-gold/25 text-gold uppercase text-[11px]">
                          <th scope="col" className="py-2.5 pr-3">Honey Variety</th>
                          <th scope="col" className="py-2.5 px-3">Primary Origin</th>
                          <th scope="col" className="py-2.5 px-3">Flavor &amp; Crystallization</th>
                          <th scope="col" className="py-2.5 px-3">Typical PKR / 1kg</th>
                          <th scope="col" className="py-2.5 pl-3">Store Availability</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 text-cream/80">
                        <tr>
                          <th scope="row" className="py-3 pr-3 font-semibold text-cream">Wild Forest Multi-Flower</th>
                          <td className="py-3 px-3">Margalla, Swat &amp; Skardu</td>
                          <td className="py-3 px-3">Rich amber; crystallizes in winter</td>
                          <td className="py-3 px-3 font-bold text-gold">Rs. 2,800</td>
                          <td className="py-3 pl-3 text-emerald-300 font-semibold">In Stock (PCSIR Certified)</td>
                        </tr>
                        <tr>
                          <th scope="row" className="py-3 pr-3 font-semibold text-cream">Sidr (Beri)</th>
                          <td className="py-3 px-3">Karak &amp; Kohat</td>
                          <td className="py-3 px-3">Dark caramel; slow granulation</td>
                          <td className="py-3 px-3">Rs. 4,500+ (seasonal)</td>
                          <td className="py-3 pl-3 text-cream/55">Seasonal / Not Listed</td>
                        </tr>
                        <tr>
                          <th scope="row" className="py-3 pr-3 font-semibold text-cream">Acacia (Phulai / Kikar)</th>
                          <td className="py-3 px-3">Attock &amp; Potohar</td>
                          <td className="py-3 px-3">Light floral; stays clear longer</td>
                          <td className="py-3 px-3">Rs. 2,200–3,000</td>
                          <td className="py-3 pl-3 text-cream/55">Not Currently Stocked</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}

                {section.showPriceTable && (
                  <div className="glass-card-dark p-5 rounded-2xl border border-gold/25 overflow-x-auto">
                    <h3 className="font-serif text-lg font-bold text-cream mb-3">
                      2026 Jungle Gold Wild Forest Honey Pricing (PKR)
                    </h3>
                    <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[460px]">
                      <thead>
                        <tr className="border-b border-gold/25 text-gold uppercase text-[11px]">
                          <th scope="col" className="py-2.5 pr-3">Jar Weight</th>
                          <th scope="col" className="py-2.5 px-3">Price (PKR)</th>
                          <th scope="col" className="py-2.5 px-3">Delivery Speed</th>
                          <th scope="col" className="py-2.5 pl-3">Direct Product Page</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 text-cream/80">
                        {ACTIVE_HONEY_PRICES.map((row) => (
                          <tr key={row.size}>
                            <th scope="row" className="py-3 pr-3 font-semibold text-cream">{row.size} Glass/Sealed Jar</th>
                            <td className="py-3 px-3 font-bold text-gold">Rs. {row.price.toLocaleString()}</td>
                            <td className="py-3 px-3">2–4 Days Pakistan COD</td>
                            <td className="py-3 pl-3">
                              <Link
                                href={`/products/wild-forest-multi-flower-honey-${row.size.toLowerCase()}`}
                                className="text-gold hover:underline font-semibold"
                              >
                                Order {row.size} →
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.showMidCta && (
                  <SxoActionStrip label="Verified by PCSIR Lahore — Ready to Dispatch Today" />
                )}
              </section>
            ))}

            {/* Visible FAQ Section (verbatim match to FAQPage JSON-LD) */}
            <section className="pt-4 space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-cream border-b border-gold/20 pb-2">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {article.faqs.map((faq) => (
                  <div key={faq.question} className="glass-card p-5 rounded-2xl border border-gold/20 space-y-2">
                    <h3 className="font-serif text-lg font-bold text-gold">
                      {faq.question}
                    </h3>
                    <p className="text-cream/80 text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Hub-and-Spoke Internal Links */}
            <section className="glass-card p-6 rounded-2xl border border-gold/25 space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-cream flex items-center gap-2">
                <ShieldCheck size={20} className="text-gold" />
                <span>Explore Products &amp; Related Guides</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {article.relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center justify-between px-4 py-3 rounded-xl bg-black/25 border border-gold/15 hover:border-gold/50 text-cream hover:text-gold text-xs sm:text-sm font-medium transition-all"
                  >
                    <span>{link.label}</span>
                    <ArrowRight size={14} className="text-gold flex-shrink-0" />
                  </Link>
                ))}
              </div>
            </section>

            {/* Bottom SXO CTA */}
            <SxoActionStrip label="Order Jungle Gold With Rs. 50,000 Purity Guarantee" />
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
