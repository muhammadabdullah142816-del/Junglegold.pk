"use client";

import { motion } from "framer-motion";
import {
  MessageCircle,
  Truck,
  ShieldCheck,
  ShoppingBag,
  MapPin,
  Clock,
  Sparkles,
  Banknote,
  CheckCircle2,
} from "lucide-react";
import type { Order } from "@/types/database";

interface OrderSuccessViewProps {
  order: Order;
  onContinue: () => void;
}

export default function OrderSuccessView({ order, onContinue }: OrderSuccessViewProps) {
  const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923240917740";
  const orderNum = order.order_number || order.id;
  const items = order.items || [];
  const itemsSubtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const finalAmount = Number(order.total_amount) || itemsSubtotal;

  const waText = encodeURIComponent(
    `Assalam-o-Alaikum Jungle Gold! I just placed Order #${orderNum} on the website.\n` +
      `Name: ${order.customer_name}\n` +
      `City: ${order.city}\n` +
      `Items: ${items.map((i) => `${i.quantity}x ${i.title} (${i.size})`).join(", ")}\n` +
      `Total: Rs. ${finalAmount.toLocaleString()}\n\n` +
      `Please confirm my order and share Leopards Courier tracking when dispatched.`
  );

  return (
    <div className="flex flex-col gap-4 text-center py-2 animate-in fade-in zoom-in-95 duration-300">
      {/* ── 1. Cozy Animated Post-Order WhatsApp Contact Banner ── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: -15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", damping: 16, stiffness: 220 }}
        className="relative overflow-hidden rounded-3xl p-5 sm:p-6 bg-gradient-to-br from-amber-500/25 via-forest-300/95 to-emerald-950/75 border-2 border-gold/45 shadow-2xl shadow-gold/20 backdrop-blur-xl text-center"
      >
        {/* Cozy Ambient Glow */}
        <div className="absolute -top-12 -left-12 w-36 h-36 bg-amber-400/25 rounded-full blur-2xl animate-pulse pointer-events-none" />
        <div
          className="absolute -bottom-12 -right-12 w-36 h-36 bg-emerald-400/20 rounded-full blur-2xl animate-pulse pointer-events-none"
          style={{ animationDelay: "1.2s" }}
        />

        {/* Animated WhatsApp & Honey Mascot Avatar */}
        <div className="relative mx-auto mb-3.5 w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">
          <motion.div
            animate={{
              y: [0, -6, 0],
              rotate: [0, -2, 2, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 2.4,
              ease: "easeInOut",
            }}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-green-600 via-emerald-500 to-green-400 flex items-center justify-center text-white shadow-xl shadow-green-950/70 border-2 border-white/40"
          >
            <MessageCircle size={36} className="text-white drop-shadow" />
          </motion.div>

          {/* Cozy Pulsing Honey Pill Badge */}
          <span className="absolute -top-1.5 -right-1.5 flex h-6 w-6">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-6 w-6 bg-gradient-to-br from-amber-400 to-yellow-500 border-2 border-white items-center justify-center text-[11px] shadow-md">
              🍯
            </span>
          </span>
        </div>

        {/* Main Headline & WhatsApp Text */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-amber-300 font-extrabold bg-amber-500/20 px-3 py-1 rounded-full border border-amber-400/40 mb-2.5">
            <Sparkles size={12} className="text-amber-300 animate-spin" />
            <span>Order #{orderNum} Placed</span>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-cream leading-tight">
            Thanks for Ordering! 🍯
          </h3>

          {/* Cozy Glowing Highlight Pill */}
          <div className="mt-2.5 py-2 px-3 sm:px-4 rounded-xl bg-black/40 border border-gold/40 inline-flex items-center gap-2 shadow-inner">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-80" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
            </span>
            <p className="text-gold font-bold text-xs sm:text-sm tracking-wide">
              Jungle Gold will contact you on WhatsApp!
            </p>
          </div>

          <p className="text-cream/80 text-xs sm:text-sm mt-3 max-w-sm mx-auto leading-relaxed">
            Assalam-o-Alaikum <strong className="text-cream font-bold">{order.customer_name}</strong>!
            Our dispatch team is packaging your 100% pure raw honey harvest and will WhatsApp your number{" "}
            <span className="text-gold font-semibold underline decoration-gold/50 underline-offset-2">
              {order.phone}
            </span>{" "}
            shortly with confirmation &amp; Leopards Courier tracking.
          </p>
        </motion.div>
      </motion.div>

      {/* ── 2. Order Details Card ── */}
      <div className="glass-card rounded-2xl p-4 sm:p-5 border border-gold/25 text-left space-y-3 bg-gradient-to-br from-forest-400/90 to-forest-300/80 shadow-lg">
        <div className="flex justify-between items-center text-xs text-cream/70 border-b border-white/10 pb-2">
          <span className="flex items-center gap-1.5">
            <MapPin size={13} className="text-gold" /> Destination:
          </span>
          <span className="font-semibold text-cream">{order.city}</span>
        </div>

        <p className="text-xs text-cream/80 bg-black/20 p-2.5 rounded-lg border border-white/5 line-clamp-2">
          {order.address}
        </p>

        {/* Products list */}
        <div className="border-t border-white/10 pt-2.5 space-y-2">
          {items.map((item, idx) => (
            <div key={idx} className="flex justify-between text-xs text-cream/80">
              <span>
                {item.quantity}x {item.title} <span className="text-cream/40">({item.size})</span>
              </span>
              <span className="text-gold font-medium">Rs. {(item.price * item.quantity).toLocaleString()}</span>
            </div>
          ))}
        </div>

        {/* Pricing breakdown */}
        <div className="border-t border-white/10 pt-2.5 space-y-1.5 text-xs text-cream/70">
          <div className="flex justify-between items-center">
            <span>Products Subtotal:</span>
            <span className="text-cream font-medium">Rs. {itemsSubtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="flex items-center gap-1">
              <Truck size={13} className="text-amber-400" />
              <span>Leopards Delivery (All Pakistan):</span>
            </span>
            <span className="font-semibold text-amber-300">
              Rs. {Math.max(0, finalAmount - itemsSubtotal > 50 ? finalAmount - itemsSubtotal - 50 : 200).toLocaleString()}
            </span>
          </div>
          {finalAmount > itemsSubtotal && (
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-1">
                <Banknote size={13} className="text-green-400" />
                <span>COD Handling Surcharge:</span>
              </span>
              <span className="text-green-300 font-medium">
                Rs. {Math.max(50, Math.round(itemsSubtotal * 0.01)).toLocaleString()}
              </span>
            </div>
          )}
        </div>

        {/* Grand Total */}
        <div className="border-t border-gold/30 pt-3 flex justify-between items-center">
          <div>
            <span className="text-xs font-bold text-cream block">Total Payable at Doorstep:</span>
            <span className="text-[10px] text-cream/50">Pay cash to Leopards Courier</span>
          </div>
          <span className="font-serif text-xl sm:text-2xl font-bold text-gold">
            Rs. {finalAmount.toLocaleString()}
          </span>
        </div>
      </div>

      {/* ── 3. WhatsApp & Navigation Actions ── */}
      <div className="flex flex-col gap-2.5 pt-1">
        <a
          href={`https://api.whatsapp.com/send?phone=${wa}&text=${waText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[48px] flex items-center justify-center gap-2.5 bg-gradient-to-r from-green-700 via-emerald-700 to-green-700 hover:from-green-600 hover:to-emerald-600 text-white font-black py-4 px-5 rounded-2xl text-sm sm:text-base transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-green-950/60 border border-green-400/40 cursor-pointer"
        >
          <MessageCircle size={22} className="animate-pulse" />
          <span>Chat with Dispatch Team on WhatsApp</span>
        </a>

        <button
          onClick={onContinue}
          className="w-full border border-gold/30 hover:border-gold/60 text-cream/80 hover:text-cream font-semibold py-3 rounded-xl transition-all text-xs sm:text-sm cursor-pointer"
        >
          Continue Browsing
        </button>
      </div>

      {/* Trust guarantees */}
      <div className="flex items-center justify-center gap-4 text-[11px] text-cream/50 pt-1 pb-2">
        <span className="flex items-center gap-1">
          <Truck size={13} className="text-gold" /> Leopards Express
        </span>
        <span className="flex items-center gap-1">
          <ShieldCheck size={13} className="text-gold" /> Rs. 50,000 Guarantee
        </span>
      </div>
    </div>
  );
}
