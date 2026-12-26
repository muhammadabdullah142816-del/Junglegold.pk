"use client";

import { useState } from "react";
import { ShoppingCart, CheckCircle, MessageCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types/database";
import { BRAND_INFO } from "@/lib/site-config";

export default function ProductDetailActions({ product }: { product: Product }) {
  const { add, openDrawer } = useCart();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [added, setAdded] = useState(false);

  const variants = product.variants?.length ? product.variants : [];
  const variant = variants[selectedIdx] || variants[0];
  const inStock = variant?.in_stock ?? true;
  const coverImage = product.images?.[0] || "/products.jpg";

  function handleAddToCart() {
    if (!variant || !inStock) return;
    add({
      id: product.id,
      title: product.title,
      size: variant.size,
      price: variant.price,
      quantity: 1,
      image: coverImage,
    });
    setAdded(true);
    openDrawer();
    setTimeout(() => setAdded(false), 1800);
  }

  const waMessage = encodeURIComponent(
    `Assalam-o-Alaikum Jungle Gold! I want to order ${product.title} (${variant?.size || "Standard"} - Rs. ${variant?.price || 700}) via Cash on Delivery.`
  );
  const waUrl = `https://api.whatsapp.com/send?phone=${BRAND_INFO.whatsappNumber}&text=${waMessage}`;

  return (
    <div className="space-y-4">
      {variants.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {variants.map((v, idx) => (
            <button
              type="button"
              key={v.id || idx}
              onClick={() => setSelectedIdx(idx)}
              disabled={!v.in_stock}
              className={`min-h-[48px] px-4 py-2 rounded-xl border text-sm font-bold transition-all cursor-pointer ${
                idx === selectedIdx
                  ? "bg-gold text-forest border-gold shadow-gold-glow"
                  : v.in_stock
                  ? "border-gold/30 text-cream/80 hover:border-gold"
                  : "border-white/10 text-cream/30 cursor-not-allowed line-through"
              }`}
            >
              {v.size} — Rs. {Number(v.price).toLocaleString()}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!variant || !inStock}
          className="flex-1 min-h-[48px] bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:via-yellow-300 hover:to-amber-400 text-stone-950 font-black px-6 py-3.5 rounded-xl shadow-lg shadow-amber-500/30 border border-yellow-200/80 flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer disabled:opacity-50"
        >
          {added ? (
            <>
              <CheckCircle size={18} /> Added to Cart
            </>
          ) : (
            <>
              <ShoppingCart size={18} />
              <span>
                Order COD Now — Rs. {variant ? Number(variant.price).toLocaleString() : "---"}
              </span>
            </>
          )}
        </button>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[48px] bg-green-700 hover:bg-green-600 text-white font-bold px-5 py-3.5 rounded-xl flex items-center justify-center gap-2 text-sm sm:text-base transition-colors shadow-md"
        >
          <MessageCircle size={18} />
          <span>WhatsApp Order</span>
        </a>
      </div>
    </div>
  );
}
