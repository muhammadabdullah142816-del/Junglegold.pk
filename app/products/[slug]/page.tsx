import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShieldCheck, Truck, FlaskConical, ArrowLeft, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SafeImage from "@/components/SafeImage";
import ProductDetailActions from "@/components/ProductDetailActions";
import { fetchProducts } from "@/lib/api";
import { findProductBySlug, getProductSlug } from "@/lib/catalog";
import { BRAND_INFO, PCSIR_LAB_REPORT, SITE_URL } from "@/lib/site-config";

export const revalidate = 300;

export async function generateStaticParams() {
  const products = await fetchProducts();
  return products.map((product) => ({
    slug: getProductSlug(product),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const products = await fetchProducts();
  const product = findProductBySlug(products, slug);

  if (!product) {
    return {
      title: "Product Not Found",
      robots: { index: false, follow: false },
    };
  }

  const canonicalUrl = `${SITE_URL}/products/${getProductSlug(product)}`;
  const primaryVariant = product.variants?.[0];
  const priceText = primaryVariant ? `Rs. ${Number(primaryVariant.price).toLocaleString()}` : "PKR 700";
  const sizeText = primaryVariant?.size || "Raw Jar";
  const primaryImg = product.images?.[0] || "/products.jpg";
  const absImg = primaryImg.startsWith("http")
    ? primaryImg
    : `${SITE_URL}${primaryImg.startsWith("/") ? "" : "/"}${primaryImg}`;

  return {
    title: `${product.title} (${priceText}) — Pure Raw Honey Pakistan`,
    description: `Order ${product.title} (${sizeText}) at ${priceText} from ${BRAND_INFO.name}. PCSIR Lahore verified (${PCSIR_LAB_REPORT.results.moistureContentPercent}% moisture, ${PCSIR_LAB_REPORT.results.sucroseContentPercent}% sucrose) with nationwide Cash on Delivery & Rs. 50,000 Purity Guarantee.`,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${product.title} — ${priceText} | ${BRAND_INFO.name}`,
      description: product.description.slice(0, 155),
      url: canonicalUrl,
      siteName: BRAND_INFO.name,
      images: [{ url: absImg, width: 1000, height: 1000, alt: product.title }],
      locale: "en_PK",
      type: "website",
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const products = await fetchProducts();
  const product = findProductBySlug(products, slug);

  if (!product) {
    notFound();
  }

  const canonicalUrl = `${SITE_URL}/products/${getProductSlug(product)}`;
  const primaryVariant = product.variants?.[0] || { id: "std", size: "500g", price: 1400, in_stock: true };
  const images = product.images?.length ? product.images : ["/products.jpg"];
  const absoluteImages = images.map((img) =>
    img.startsWith("http") ? img : `${SITE_URL}${img.startsWith("/") ? "" : "/"}${img}`
  );
  const priceValidUntil = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${canonicalUrl}#product`,
    name: product.title,
    image: absoluteImages,
    description:
      product.description ||
      `${product.title} from ${BRAND_INFO.name} (${BRAND_INFO.parentOrganization}, ${BRAND_INFO.addressLine}). PCSIR verified raw honey.`,
    sku: `JG-${product.id.replace(/[^a-zA-Z0-9]/g, "").slice(0, 8).toUpperCase()}`,
    brand: {
      "@type": "Brand",
      name: BRAND_INFO.name,
    },
      offers: {
      "@type": "Offer",
      url: canonicalUrl,
      priceCurrency: "PKR",
      price: String(primaryVariant.price),
      priceValidUntil,
      availability: primaryVariant.in_stock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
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

  const otherProducts = products.filter((p) => p.id !== product.id);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <Navbar />
      <main className="pt-20 min-h-screen bg-forest pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <nav aria-label="Breadcrumb" className="text-xs text-cream/60 mb-6 flex items-center gap-2 flex-wrap">
            <Link href="/" className="hover:text-gold transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/#products" className="hover:text-gold transition-colors">
              Products
            </Link>
            <span>/</span>
            <span className="text-gold font-medium">{product.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Gallery */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-gold/25 bg-black/30">
                <SafeImage
                  src={images[0]}
                  fallbackSrc="/products.jpg"
                  alt={`${product.title} jar — 100% pure raw honey by Jungle Gold Pakistan`}
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 450px"
                  className="object-cover"
                />
              </div>

              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-2.5">
                  {images.slice(0, 4).map((img, i) => (
                    <div
                      key={i}
                      className="relative aspect-square rounded-xl overflow-hidden border border-gold/20 bg-black/30"
                    >
                      <SafeImage
                        src={img}
                        fallbackSrc="/products.jpg"
                        alt={`${product.title} closeup ${i + 1}`}
                        fill
                        sizes="120px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gold bg-gold/10 border border-gold/25 px-3 py-1 rounded-full mb-3">
                  <FlaskConical size={13} /> PCSIR Lahore Lab Verified
                </span>
                <h1 className="font-serif text-3xl sm:text-5xl font-bold text-cream leading-tight mb-3">
                  {product.title}
                </h1>
                <p className="text-cream/75 text-sm sm:text-base leading-relaxed">
                  <strong>
                    Rs. {Number(primaryVariant.price).toLocaleString()} ({primaryVariant.size})
                  </strong>{" "}
                  — 100% raw, unfiltered Wild Forest Multi-Flower honey delivered nationwide across Pakistan via Cash on Delivery in 2–4 business days and backed by our Rs. 50,000 Purity Guarantee.
                </p>
              </div>

              <div className="glass-card-dark p-5 rounded-2xl border border-gold/25 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-cream/55 block">
                      Price ({primaryVariant.size})
                    </span>
                    <span className="font-serif text-3xl sm:text-4xl font-bold text-gold">
                      Rs. {Number(primaryVariant.price).toLocaleString()}
                    </span>
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-950/60 text-emerald-300 border border-emerald-700/40 inline-flex items-center gap-1">
                    <CheckCircle2 size={13} /> {primaryVariant.in_stock ? "In Stock" : "Out of Stock"}
                  </span>
                </div>

                <ProductDetailActions product={product} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-white/10 text-xs text-cream/75">
                  <div className="flex items-center gap-2">
                    <Truck size={15} className="text-gold flex-shrink-0" />
                    <span>Cash on Delivery (2–4 business days)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={15} className="text-gold flex-shrink-0" />
                    <span>Rs. 50,000 Lab Purity Guarantee</span>
                  </div>
                </div>
              </div>

              {/* Lab Verification Table */}
              <div className="glass-card p-5 rounded-2xl border border-gold/20">
                <h2 className="font-serif text-xl font-bold text-cream mb-3">
                  Verified Lab &amp; Quality Specifications
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-gold/20 text-gold uppercase text-[11px]">
                        <th scope="col" className="py-2 pr-3">Parameter</th>
                        <th scope="col" className="py-2 px-3">Jungle Gold Result</th>
                        <th scope="col" className="py-2 pl-3">PCSIR / HBRI Standard</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-cream/80">
                      <tr>
                        <th scope="row" className="py-2.5 pr-3 font-medium text-cream">Moisture Content</th>
                        <td className="py-2.5 px-3 font-bold text-gold">{PCSIR_LAB_REPORT.results.moistureContentPercent}%</td>
                        <td className="py-2.5 pl-3">&lt; 20%</td>
                      </tr>
                      <tr>
                        <th scope="row" className="py-2.5 pr-3 font-medium text-cream">Sucrose Content</th>
                        <td className="py-2.5 px-3 font-bold text-gold">{PCSIR_LAB_REPORT.results.sucroseContentPercent}%</td>
                        <td className="py-2.5 pl-3">&lt;= 5%</td>
                      </tr>
                      <tr>
                        <th scope="row" className="py-2.5 pr-3 font-medium text-cream">Heat / Additives</th>
                        <td className="py-2.5 px-3 font-bold text-gold">Unheated (&lt; 40°C), 0% Syrup</td>
                        <td className="py-2.5 pl-3">HMF &lt; 40 mg/kg</td>
                      </tr>
                      <tr>
                        <th scope="row" className="py-2.5 pr-3 font-medium text-cream">Parent Entity</th>
                        <td className="py-2.5 px-3" colSpan={2}>{BRAND_INFO.parentOrganization}, {BRAND_INFO.addressLine} (Est. {BRAND_INFO.foundingYear})</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Full Harvest Story */}
              <div className="glass-card p-5 rounded-2xl border border-gold/15 space-y-3">
                <h2 className="font-serif text-xl font-bold text-cream">
                  Harvest Origin &amp; Raw Honey Notes
                </h2>
                <p className="text-cream/75 text-sm leading-relaxed whitespace-pre-line">
                  {product.description}
                </p>
                <div className="flex flex-wrap gap-3 pt-2 text-xs">
                  <Link href="/lab-reports" className="text-gold hover:underline font-semibold">
                    Inspect Official PCSIR Report →
                  </Link>
                  <Link href="/blog/pure-raw-honey-pakistan-buying-guide" className="text-gold hover:underline font-semibold">
                    Read Pure Honey Buying Guide →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Verified Customer Reviews (matches AggregateRating schema) */}
          <section className="mt-12 pt-8 border-t border-gold/15">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-cream">
                  Verified Customer Reviews
                </h2>
                <p className="text-gold text-xs sm:text-sm font-semibold mt-1">
                  Rated {BRAND_INFO.verifiedReviews.ratingValue} / 5 based on{" "}
                  {BRAND_INFO.verifiedReviews.reviewCount} verified Pakistani buyers
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  name: "Asad Mehmood",
                  city: "Lahore",
                  text: "The Skardu Sidr is unlike anything I've tasted. Dense, dark, and incredibly aromatic. Worth every rupee.",
                },
                {
                  name: "Fatima Zahra",
                  city: "Karachi",
                  text: "Ordered for my parents. My mother said it reminded her of honey from her village 40 years ago. That's the highest compliment.",
                },
                {
                  name: "Dr. Bilal Khan",
                  city: "Islamabad",
                  text: "As someone who tests food quality, I can confirm the purity is real. Crystallized perfectly after two weeks — textbook raw honey.",
                },
              ].map((r) => (
                <div key={r.name} className="glass-card p-4 rounded-2xl border border-gold/15 flex flex-col gap-2">
                  <p className="text-gold text-xs font-bold tracking-widest" aria-label="5 out of 5 stars">
                    ★★★★★
                  </p>
                  <p className="text-cream/80 text-xs sm:text-sm leading-relaxed">
                    &ldquo;{r.text}&rdquo;
                  </p>
                  <p className="text-cream font-serif font-bold text-xs mt-auto pt-2 border-t border-white/10">
                    {r.name} — <span className="text-cream/55 font-sans font-normal">{r.city}</span>
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Other Jar Sizes (zero orphan pages) */}
          {otherProducts.length > 0 && (
            <section className="mt-16 pt-10 border-t border-gold/15">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-2xl font-bold text-cream">
                  Other Pure Honey Jar Sizes
                </h2>
                <Link
                  href="/#products"
                  className="inline-flex items-center gap-1.5 text-xs text-gold hover:underline font-semibold"
                >
                  <ArrowLeft size={14} /> All Storefront Products
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {otherProducts.map((item) => {
                  const v = item.variants?.[0];
                  return (
                    <Link
                      key={item.id}
                      href={`/products/${getProductSlug(item)}`}
                      className="glass-card p-4 rounded-2xl border border-gold/20 hover:border-gold/50 transition-all flex items-center gap-4"
                    >
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border border-gold/20">
                        <SafeImage
                          src={item.images?.[0] || "/products.jpg"}
                          fallbackSrc="/products.jpg"
                          alt={item.title}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-serif font-bold text-cream text-sm truncate">{item.title}</p>
                        <p className="text-gold font-bold text-sm mt-1">
                          Rs. {v ? Number(v.price).toLocaleString() : "---"} ({v?.size || ""})
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
