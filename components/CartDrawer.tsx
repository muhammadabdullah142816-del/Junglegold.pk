"use client";
import { useState } from "react";
import { X, Minus, Plus, ShoppingBag, Truck, ShieldCheck, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import CheckoutForm from "./CheckoutForm";
import OrderSuccessView from "./OrderSuccessView";
import type { Order } from "@/types/database";

export default function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { items, setQty, remove, clear, total } = useCart();
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const totalJars = items.reduce((s, i) => s + i.quantity, 0);

  function handleClose() {
    setConfirmedOrder(null);
    onClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md"
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 z-[101] w-full max-w-lg h-[100dvh] max-h-[100dvh] bg-[#0c1a13] border-l border-gold/25 flex flex-col shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex-shrink-0 flex items-center justify-between p-4 sm:p-5 border-b border-gold/15 bg-gradient-to-r from-forest-400 via-forest-300 to-forest-400">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold/15 border border-gold/30 flex items-center justify-center text-gold shadow-inner">
                  <ShoppingBag size={20} />
                </div>
                <div>
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-cream tracking-wide">
                    {confirmedOrder ? "Order Receipt" : "Your Order & Checkout"}
                  </h2>
                  <p className="text-cream/50 text-xs">
                    {confirmedOrder
                      ? `Order #${confirmedOrder.order_number || confirmedOrder.id}`
                      : items.length === 0
                      ? "Cart is empty"
                      : `${totalJars} jar${totalJars === 1 ? "" : "s"} in order`}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {!confirmedOrder && items.length > 0 && (
                  <button
                    onClick={clear}
                    className="text-xs text-cream/40 hover:text-red-400 transition-colors px-2.5 py-1.5 rounded-lg border border-white/10 hover:border-red-400/30 cursor-pointer"
                  >
                    Clear All
                  </button>
                )}
                <button
                  onClick={handleClose}
                  className="w-9 h-9 p-1 flex items-center justify-center text-cream/60 hover:text-gold hover:bg-white/5 transition-all rounded-lg cursor-pointer"
                  aria-label="Close cart drawer"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Leopards Courier Delivery Banner (Only shown during shopping / checkout) */}
            {!confirmedOrder && (
              <div className="bg-gradient-to-r from-amber-500/15 via-gold/15 to-amber-600/10 border-b border-gold/20 px-4 sm:px-5 py-2.5 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-amber-500/20 border border-gold/40 flex items-center justify-center text-gold shadow-sm flex-shrink-0">
                    <Truck size={15} />
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1.5 font-bold text-cream">
                      <span>Leopards Courier Shipping</span>
                      <span className="text-[10px] bg-amber-400/20 text-amber-300 font-semibold px-1.5 py-0.5 rounded border border-amber-400/30">
                        Pakistan-Wide
                      </span>
                    </div>
                    <span className="text-[11px] text-cream/70">
                      Calculated live by City Zone, Weight &amp; Speed • 1–5 Days
                    </span>
                  </div>
                </div>
                <span className="hidden xs:inline-flex text-[10px] font-bold text-green-400 bg-green-950/60 border border-green-500/30 px-2 py-0.5 rounded-full">
                  COD + Prepaid
                </span>
              </div>
            )}

            {/* Body */}
            <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5 overscroll-contain space-y-6">
              {/* Case 1: Order Confirmed Screen with Cozy WhatsApp Banner */}
              {confirmedOrder ? (
                <OrderSuccessView
                  order={confirmedOrder}
                  onContinue={handleClose}
                />
              ) : items.length === 0 ? (
                /* Case 2: Cart genuinely empty */
                <div className="flex flex-col items-center justify-center h-full min-h-[320px] gap-4 text-center py-12">
                  <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-cream/25">
                    <ShoppingBag size={40} />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-cream mb-1">Your cart is empty</h3>
                    <p className="text-cream/40 text-xs max-w-xs mx-auto">
                      Explore our 100% pure raw wild forest honey harvested directly from natural hives.
                    </p>
                  </div>
                  <button
                    onClick={handleClose}
                    className="mt-2 bg-gold/15 hover:bg-gold/25 text-gold border border-gold/30 hover:border-gold/60 text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl transition-all cursor-pointer"
                  >
                    Explore Pure Honey →
                  </button>
                </div>
              ) : (
                /* Case 3: Items in cart ready for checkout */
                <>
                  {/* Selected Items Section */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-gold/90 flex items-center gap-1.5">
                        <Sparkles size={13} className="text-gold" />
                        Selected Products ({totalJars})
                      </span>
                      <span className="text-xs text-cream/60">
                        Subtotal: <strong className="text-gold font-semibold">Rs. {total.toLocaleString()}</strong>
                      </span>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      {items.map((item) => (
                        <div
                          key={item.id + item.size}
                          className="relative flex gap-3 p-3.5 rounded-2xl border border-gold/20 bg-forest-400/40 hover:border-gold/35 transition-all shadow-md backdrop-blur-sm"
                        >
                          <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-black/30 border border-gold/20">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={item.image || "/products.jpg"}
                              alt={item.title}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                const target = e.currentTarget;
                                if (target.src !== "/products.jpg") {
                                  target.src = "/products.jpg";
                                }
                              }}
                            />
                          </div>

                          <div className="flex-1 min-w-0 pr-6 flex flex-col justify-between">
                            <div>
                              <p className="font-serif text-sm font-bold text-cream truncate">{item.title}</p>
                              <span className="inline-block text-[11px] font-semibold text-gold/90 bg-gold/10 px-2 py-0.5 rounded-md border border-gold/20 mt-1">
                                {item.size}
                              </span>
                            </div>

                            <div className="flex items-center justify-between mt-2 pt-1 border-t border-white/5">
                              {/* Quantity Stepper */}
                              <div className="flex items-center gap-2 bg-black/30 rounded-lg p-0.5 border border-white/10">
                                <button
                                  onClick={() => {
                                    if (item.quantity <= 1) {
                                      remove(item.id, item.size);
                                    } else {
                                      setQty(item.id, item.size, item.quantity - 1);
                                    }
                                  }}
                                  className="w-6 h-6 flex items-center justify-center rounded-md text-cream/70 hover:text-gold hover:bg-white/10 transition-all cursor-pointer"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus size={12} />
                                </button>
                                <span className="text-xs font-bold w-5 text-center text-cream">{item.quantity}</span>
                                <button
                                  onClick={() => setQty(item.id, item.size, item.quantity + 1)}
                                  className="w-6 h-6 flex items-center justify-center rounded-md text-cream/70 hover:text-gold hover:bg-white/10 transition-all cursor-pointer"
                                  aria-label="Increase quantity"
                                >
                                  <Plus size={12} />
                                </button>
                              </div>

                              <span className="font-serif text-gold font-bold text-sm sm:text-base">
                                Rs. {(item.price * item.quantity).toLocaleString()}
                              </span>
                            </div>
                          </div>

                          {/* Remove item button */}
                          <button
                            onClick={() => remove(item.id, item.size)}
                            className="absolute top-2.5 right-2.5 p-1 rounded-lg text-cream/40 hover:text-red-400 hover:bg-red-500/10 transition-all cursor-pointer"
                            aria-label={`Remove ${item.title} (${item.size}) from cart`}
                            title="Remove item"
                          >
                            <X size={15} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="gold-divider opacity-30 my-2" />

                  {/* Direct Delivery & Checkout Form */}
                  <CheckoutForm
                    onSuccess={handleClose}
                    onOrderSuccess={(order) => setConfirmedOrder(order)}
                  />
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
