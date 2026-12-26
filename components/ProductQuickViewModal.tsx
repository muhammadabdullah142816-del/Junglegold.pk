"use client";

import { useState } from "react";
import { 
  X, 
  CheckCircle, 
  XCircle, 
  ChevronLeft, 
  ChevronRight, 
  ShoppingCart, 
  ShieldCheck, 
  Truck, 
  Sparkles,
  MessageCircle,
  Award
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types/database";
import LeopardsCalculator from "./LeopardsCalculator";
import type { ShippingCalculationResult } from "@/lib/leopards";
import SafeImage from "./SafeImage";

interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductQuickViewModal({ product, onClose }: ProductQuickViewModalProps) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [shippingCalc, setShippingCalc] = useState<ShippingCalculationResult | null>(null);
  const { add, openDrawer } = useCart();

  if (!product) return null;

  const images = product.images && product.images.length > 0 ? product.images : ["/products.jpg"];
  const currentVariant = product.variants?.[selectedVariantIdx] || product.variants?.[0];
  const inStock = currentVariant?.in_stock ?? true;

  const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923240917740";

  function handleAddToCart() {
    if (!currentVariant || !inStock) return;

    add({
      id: product!.id,
      title: product!.title,
      size: currentVariant.size,
      price: currentVariant.price,
      quantity: quantity,
      image: images[activeImgIdx] || images[0] || "/products.jpg",
    });

    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
      openDrawer();
    }, 600);
  }

  function handleDirectWhatsApp() {
    if (!currentVariant) return;

    const shippingText = shippingCalc
      ? `City: ${shippingCalc.destinationCity} (${shippingCalc.zone.zoneCode})\n` +
        `Shipping (${shippingCalc.serviceType}): Rs. ${shippingCalc.shippingCharge.toLocaleString()} (${shippingCalc.estimatedDays})\n` +
        (shippingCalc.isCOD ? `COD Handling: Rs. ${shippingCalc.codFee.toLocaleString()}\n` : "") +
        `*Grand Total: Rs. ${shippingCalc.grandTotal.toLocaleString()}*\n\n`
      : "";

    const msg = encodeURIComponent(
      `🍯 *Order Inquiry — Jungle Gold*\n` +
      `Product: ${product!.title}\n` +
      `Size: ${currentVariant.size}\n` +
      `Quantity: ${quantity}\n` +
      `Subtotal: Rs. ${(currentVariant.price * quantity).toLocaleString()}\n` +
      shippingText +
      `I want to confirm this order via Leopards Cash on Delivery!`
    );
    window.open(`https://api.whatsapp.com/send?phone=${wa}&text=${msg}`, "_blank");
  }

  return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150"
        />

        {/* Modal Container */}
        <div className="relative w-full max-w-4xl bg-forest-300 border border-gold/30 rounded-3xl shadow-2xl overflow-hidden z-10 my-auto text-cream animate-in zoom-in-95 duration-200">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-30 p-2 sm:p-2.5 rounded-full bg-black/70 hover:bg-gold text-cream hover:text-forest transition-all border border-gold/30 shadow-lg"
            aria-label="Close product view"
          >
            <X size={18} />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 p-4 sm:p-8 max-h-[85vh] overflow-y-auto">
            {/* Left: Interactive Media Gallery */}
            <div className="flex flex-col gap-3 sm:gap-4">
              {/* Main Image Stage */}
              <div className="relative aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden bg-black/40 border border-gold/20 group">
                <SafeImage
                  src={images[activeImgIdx] || "/products.jpg"}
                  fallbackSrc="/products.jpg"
                  alt={product.title}
                  fill
                  quality={80}
                  sizes="(max-width: 768px) 92vw, 440px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Stock Badge */}
                <div className={`absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-bold backdrop-blur-md border ${
                  inStock
                    ? "bg-green-900/90 text-green-300 border-green-500/40"
                    : "bg-red-900/90 text-red-300 border-red-500/40"
                }`}>
                  {inStock ? <CheckCircle size={12} /> : <XCircle size={12} />}
                  {inStock ? "In Stock" : "Sold Out"}
                </div>

                {/* Left/Right Carousel Controls */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={() => setActiveImgIdx((prev) => (prev - 1 + images.length) % images.length)}
                      className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 hover:bg-gold text-cream hover:text-forest transition-all shadow-md min-w-[36px] min-h-[36px] flex items-center justify-center"
                      aria-label="Previous image"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={() => setActiveImgIdx((prev) => (prev + 1) % images.length)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 hover:bg-gold text-cream hover:text-forest transition-all shadow-md min-w-[36px] min-h-[36px] flex items-center justify-center"
                      aria-label="Next image"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails Strip */}
              {images.length > 1 && (
                <div className="flex gap-2.5 overflow-x-auto pb-1 hide-scrollbar">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImgIdx(idx)}
                      className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                        idx === activeImgIdx
                          ? "border-gold shadow-gold-glow scale-105"
                          : "border-gold/20 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <SafeImage
                        src={img}
                        fallbackSrc="/products.jpg"
                        alt={`${product.title} view ${idx + 1}`}
                        fill
                        quality={65}
                        sizes="64px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Purity Guarantee Trust Box */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3 p-3 sm:p-4 rounded-xl glass-card border border-gold/15 text-[11px] sm:text-xs text-cream/75">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <ShieldCheck className="text-gold flex-shrink-0" size={16} />
                  <span>PCSIR Lab Tested</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Truck className="text-gold flex-shrink-0" size={16} />
                  <span>Leopards COD Nationwide</span>
                </div>
              </div>
            </div>

            {/* Right: Product Details & Easy Order Configurator */}
            <div className="flex flex-col justify-between gap-6">
              <div>
                {/* Brand Tag */}
                <div className="flex items-center gap-2 text-gold text-xs font-bold uppercase tracking-widest mb-2">
                  <Award size={14} /> Jungle Gold Certified Raw Harvest
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-cream mb-3">
                  {product.title}
                </h2>

                <p className="text-cream/70 text-sm sm:text-base leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Price Display */}
                <div className="p-4 rounded-2xl bg-forest-100/60 border border-gold/20 mb-6 flex items-baseline justify-between">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-cream/50 block mb-0.5">Price</span>
                    <span className="font-serif text-3xl sm:text-4xl font-bold text-gold">
                      Rs. {currentVariant ? (currentVariant.price * quantity).toLocaleString() : "---"}
                    </span>
                  </div>
                  {quantity > 1 && (
                    <span className="text-cream/50 text-xs">
                      (Rs. {currentVariant?.price.toLocaleString()} each)
                    </span>
                  )}
                </div>

                {/* Size / Variant Selector */}
                {product.variants && product.variants.length > 0 && (
                  <div className="mb-6">
                    <label className="text-xs uppercase tracking-wider text-cream/60 font-semibold block mb-3">
                      Select Bottle Size
                    </label>
                    <div className="grid grid-cols-3 gap-2.5">
                      {product.variants.map((v, idx) => (
                        <button
                          key={v.id || idx}
                          onClick={() => setSelectedVariantIdx(idx)}
                          disabled={!v.in_stock}
                          className={`p-3 rounded-xl text-center border font-medium transition-all ${
                            idx === selectedVariantIdx
                              ? "bg-gold text-forest border-gold font-bold shadow-gold-glow scale-[1.02]"
                              : v.in_stock
                              ? "border-gold/30 bg-white/5 text-cream/80 hover:border-gold/70"
                              : "border-white/10 text-cream/20 bg-black/20 cursor-not-allowed line-through"
                          }`}
                        >
                          <div className="text-sm font-bold">{v.size}</div>
                          <div className="text-xs opacity-80 mt-0.5">Rs. {v.price.toLocaleString()}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity Selector */}
                <div className="mb-6">
                  <label className="text-xs uppercase tracking-wider text-cream/60 font-semibold block mb-2">
                    Quantity
                  </label>
                  <div className="inline-flex items-center bg-white/5 border border-gold/20 rounded-xl overflow-hidden p-1">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-10 h-10 flex items-center justify-center text-lg font-bold hover:bg-gold/20 text-cream rounded-lg transition-colors cursor-pointer"
                    >
                      -
                    </button>
                    <span className="w-12 text-center font-bold text-gold text-lg">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-10 h-10 flex items-center justify-center text-lg font-bold hover:bg-gold/20 text-cream rounded-lg transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Real-time Leopards Courier Shipping Calculator */}
                <div className="mb-6">
                  <LeopardsCalculator
                    productPrice={currentVariant?.price || 0}
                    quantity={quantity}
                    sizeString={currentVariant?.size || "500g"}
                    onCalculationChange={setShippingCalc}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
                {/* Add To Cart Button */}
                <button
                  onClick={handleAddToCart}
                  disabled={!currentVariant || !inStock}
                  className={`w-full py-4 rounded-xl font-black flex items-center justify-center gap-2.5 text-base transition-all cursor-pointer shadow-xl ${
                      inStock
                      ? added
                        ? "bg-green-700 text-white scale-95"
                        : "bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:via-yellow-300 hover:to-amber-400 text-stone-950 shadow-amber-500/40 border border-yellow-200/80 hover:scale-[1.02] active:scale-[0.98]"
                      : "bg-white/10 text-cream/30 cursor-not-allowed"
                  }`}
                >
                  {added ? (
                    <>
                      <CheckCircle size={20} /> Added to Cart!
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={20} /> Add to Cart — Rs. {(currentVariant ? currentVariant.price * quantity : 0).toLocaleString()}
                    </>
                  )}
                </button>

                {/* Instant 1-Tap WhatsApp Order */}
                <button
                  onClick={handleDirectWhatsApp}
                  className="w-full min-h-[48px] py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 bg-green-700 hover:bg-green-600 text-white text-sm transition-all hover:scale-[1.01] shadow-md shadow-green-950/40"
                >
                  <MessageCircle size={18} />
                  Instant Order via WhatsApp (Cash on Delivery)
                </button>

                <p className="text-center text-cream/40 text-xs flex items-center justify-center gap-1.5 mt-1">
                  <Sparkles size={12} className="text-gold" /> Unpasteurized, 100% Organic & Naturally Filtered
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}
