"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ShoppingCart, CheckCircle, XCircle, ChevronLeft, ChevronRight, Eye, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { DEFAULT_PRODUCTS } from "@/lib/default-products";
import { getProductSlug } from "@/lib/catalog";
import type { Product } from "@/types/database";
import SafeImage from "./SafeImage";

const ProductQuickViewModal = dynamic(
  () => import("@/components/ProductQuickViewModal"),
  { ssr: false }
);

function getCardBullets(size: string): [string, string, string] {
  const s = (size || "").toLowerCase();
  if (s.includes("125")) {
    return [
      "Trial pocket jar — ideal first-time purity test",
      "100% raw & unfiltered wild forest nectar",
      "PCSIR Lahore certified (17.2% moisture)",
    ];
  }
  if (s.includes("250")) {
    return [
      "Everyday personal wellness & immunity jar",
      "Cold-extracted under 40°C (live enzymes intact)",
      "0% sugar syrup • Leopards COD nationwide",
    ];
  }
  if (s.includes("500")) {
    return [
      "Popular family pack for kitchen & morning routine",
      "Multi-floral aroma with rich natural bee pollen",
      "Rs. 50,000 purity guarantee backed",
    ];
  }
  if (s.includes("1kg") || s.includes("1000")) {
    return [
      "Best-value 1kg bulk jar for full households",
      "Raw seasonal wild-hive harvest, unpasteurized",
      "Seal-verified • Open parcel check on delivery",
    ];
  }
  return [
    "100% raw, unfiltered wild forest honey",
    "PCSIR Lahore certified (2.4% sucrose)",
    "Nationwide Leopards Courier delivery",
  ];
}

export default function ProductGrid({
  initialProducts = DEFAULT_PRODUCTS,
}: {
  initialProducts?: Product[];
}) {
  const products = initialProducts && initialProducts.length > 0 ? initialProducts : DEFAULT_PRODUCTS;
  const [selectedVariant, setSelectedVariant] = useState<Record<string, number>>({});
  const [selectedImage, setSelectedImage] = useState<Record<string, number>>({});
  const [added, setAdded] = useState<string | null>(null);
  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(null);
  const { add, openDrawer } = useCart();

  function handleAdd(e: React.MouseEvent, productId: string) {
    e.stopPropagation();
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    const variantIdx = selectedVariant[productId] || 0;
    const variant = product.variants[variantIdx] || product.variants[0];
    if (!variant || !variant.in_stock) return;

    const imgIdx = selectedImage[productId] || 0;
    const images = product.images?.length > 0 ? product.images : ["/products.jpg"];

    add({
      id: product.id,
      title: product.title,
      size: variant.size,
      price: variant.price,
      quantity: 1,
      image: images[imgIdx] || images[0] || "/products.jpg",
    });

    setAdded(productId + variant.size);
    openDrawer();
    setTimeout(() => setAdded(null), 2000);
  }

  function nextImage(e: React.MouseEvent, productId: string, length: number) {
    e.stopPropagation();
    setSelectedImage((s) => ({ ...s, [productId]: ((s[productId] || 0) + 1) % length }));
  }

  function prevImage(e: React.MouseEvent, productId: string, length: number) {
    e.stopPropagation();
    setSelectedImage((s) => ({ ...s, [productId]: ((s[productId] || 0) - 1 + length) % length }));
  }

  return (
    <section id="products" className="relative py-24 px-4 sm:px-6 lg:px-8">
      {activeModalProduct && (
        <ProductQuickViewModal
          product={activeModalProduct}
          onClose={() => setActiveModalProduct(null)}
        />
      )}

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gold text-sm uppercase tracking-[0.3em] mb-4">Fresh Harvest Collection</p>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-cream mb-4">Choose Your Honey</h2>
          <div className="gold-divider max-w-xs mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => {
            const variantIdx = selectedVariant[product.id] || 0;
            const variant = product.variants?.[variantIdx] || product.variants?.[0];
            const justAdded = added === (product.id + (variant?.size || ""));
            const images = product.images?.length > 0 ? product.images : ["/products.jpg"];
            const imgIdx = selectedImage[product.id] || 0;
            const bullets = getCardBullets(variant?.size || product.title);

            return (
              <div
                key={product.id}
                onClick={() => setActiveModalProduct(product)}
                className="glass-card rounded-2xl overflow-hidden product-card-hover group flex flex-col cursor-pointer border border-gold/20 hover:border-gold/60"
              >
                {/* Image Gallery */}
                <div className="relative h-60 overflow-hidden bg-black/20">
                  <SafeImage
                    src={images[imgIdx] || "/products.jpg"}
                    fallbackSrc="/products.jpg"
                    alt={product.title}
                    fill
                    quality={60}
                    fetchPriority="low"
                    sizes="(max-width: 640px) 240px, (max-width: 1024px) 384px, 320px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest via-transparent to-transparent opacity-80" />

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-[2px] pointer-events-none">
                    <span className="flex items-center gap-2 bg-gold/95 text-forest font-bold px-4 py-2 rounded-full text-xs shadow-lg uppercase tracking-wider">
                      <Eye size={16} /> Full Details
                    </span>
                  </div>

                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={(e) => prevImage(e, product.id, images.length)}
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-gold text-white hover:text-forest rounded-full p-1.5 sm:opacity-0 sm:group-hover:opacity-100 transition-all z-10 min-w-[32px] min-h-[32px] flex items-center justify-center"
                        aria-label="Previous product image"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => nextImage(e, product.id, images.length)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-gold text-white hover:text-forest rounded-full p-1.5 sm:opacity-0 sm:group-hover:opacity-100 transition-all z-10 min-w-[32px] min-h-[32px] flex items-center justify-center"
                        aria-label="Next product image"
                      >
                        <ChevronRight size={16} />
                      </button>
                      <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-10">
                        {images.map((_, dotIdx) => (
                          <div
                            key={dotIdx}
                            className={`h-1.5 rounded-full transition-all ${dotIdx === imgIdx ? "bg-gold w-4" : "bg-white/50 w-1.5"}`}
                          />
                        ))}
                      </div>
                    </>
                  )}

                  {variant && (
                    <div
                      className={`absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-md z-10 ${
                        variant.in_stock
                          ? "bg-green-900/80 text-green-300 border border-green-500/30"
                          : "bg-red-900/80 text-red-300 border border-red-500/30"
                      }`}
                    >
                      {variant.in_stock ? <CheckCircle size={12} /> : <XCircle size={12} />}
                      {variant.in_stock ? "In Stock" : "Sold Out"}
                    </div>
                  )}
                </div>

                {/* Body: Crisp title + 3 concise bullet highlights (full story inside Quick View Modal) */}
                <div className="p-5 flex flex-col flex-1 gap-3">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-cream mb-2 group-hover:text-gold transition-colors line-clamp-1">
                      {product.title}
                    </h3>
                    <ul className="space-y-1.5 text-cream/70 text-xs">
                      {bullets.map((line) => (
                        <li key={line} className="flex items-start gap-1.5 leading-snug">
                          <Check size={13} className="text-gold flex-shrink-0 mt-0.5" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Size display / selector */}
                  {product.variants && product.variants.length > 1 ? (
                    <div onClick={(e) => e.stopPropagation()}>
                      <p className="text-cream/40 text-[10px] uppercase tracking-wider mb-1.5">Select Size</p>
                      <div className="flex flex-wrap gap-1.5">
                        {product.variants.map((v, idx) => (
                          <button
                            type="button"
                            key={v.id}
                            onClick={() => setSelectedVariant((s) => ({ ...s, [product.id]: idx }))}
                            disabled={!v.in_stock}
                            className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-all duration-200 ${
                              idx === variantIdx
                                ? "bg-gold text-forest border-gold font-bold shadow-gold-glow"
                                : v.in_stock
                                ? "border-gold/30 text-cream/70 hover:border-gold/60 hover:text-cream"
                                : "border-white/10 text-cream/20 cursor-not-allowed line-through bg-black/20"
                            }`}
                          >
                            {v.size}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : variant ? (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300 bg-amber-400/10 px-2.5 py-1 rounded-md border border-amber-400/25">
                        Jar Weight: {variant.size}
                      </span>
                      <Link
                        href={`/products/${getProductSlug(product)}`}
                        onClick={(e) => e.stopPropagation()}
                        className="text-[11px] text-gold/80 hover:text-gold hover:underline font-medium"
                      >
                        Product page →
                      </Link>
                    </div>
                  ) : null}

                  {/* Price + CTA */}
                  <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/5">
                    <div>
                      <span className="text-gold font-serif text-xl font-bold">
                        Rs. {variant ? variant.price.toLocaleString() : "---"}
                      </span>
                      <span className="text-cream/35 text-[11px] ml-1">/ {variant ? variant.size : ""}</span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => handleAdd(e, product.id)}
                      disabled={!variant || !variant.in_stock}
                      className={`min-h-[48px] flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-black transition-all duration-300 cursor-pointer shadow-md ${
                        variant && variant.in_stock
                          ? justAdded
                            ? "bg-green-700 text-white scale-95"
                            : "bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:via-yellow-300 hover:to-amber-400 text-stone-950 shadow-amber-500/30 border border-yellow-200/80 hover:scale-105"
                          : "bg-white/5 text-cream/20 cursor-not-allowed"
                      }`}
                    >
                      {justAdded ? (
                        <>
                          <CheckCircle size={14} /> Added!
                        </>
                      ) : (
                        <>
                          <ShoppingCart size={14} /> Add
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
