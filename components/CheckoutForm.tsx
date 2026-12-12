"use client";
import { useState, useMemo, FormEvent, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Loader2,
  CheckCircle2,
  Truck,
  ShieldCheck,
  ArrowRight,
  ShoppingBag,
  Phone,
  User,
  MapPin,
  Home,
  FileText,
  BadgeCheck,
  Zap,
  Clock,
  Search,
  ChevronDown,
  Banknote,
  CreditCard,
  Sparkles,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import {
  calculateCartLeopardsShipping,
  PAKISTAN_CITIES,
  TOP_QUICK_CITIES,
  DEFAULT_ORIGIN_CITY,
  ServiceType,
} from "@/lib/leopards";
import type { Order } from "@/types/database";
import OrderSuccessView from "./OrderSuccessView";

interface CheckoutFormProps {
  onSuccess?: () => void;
  onOrderSuccess?: (order: Order) => void;
}

export default function CheckoutForm({ onSuccess, onOrderSuccess }: CheckoutFormProps) {
  const { items, total, clear } = useCart();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  // Delivery & payment selections
  const [serviceType, setServiceType] = useState<ServiceType>("economy");
  const [isCOD, setIsCOD] = useState(true);
  const [searchCityQuery, setSearchCityQuery] = useState("");
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const cityDropdownRef = useRef<HTMLDivElement>(null);

  const [fields, setFields] = useState({
    customer_name: "",
    phone: "",
    city: "Lahore",
    address: "",
    notes: "",
  });

  // Close city dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (cityDropdownRef.current && !cityDropdownRef.current.contains(event.target as Node)) {
        setCityDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Comprehensive city list: displays ALL Pakistani cities sorted alphabetically, or filtered by query
  const allCitiesSorted = useMemo(() => {
    return [...PAKISTAN_CITIES].sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  const filteredCities = useMemo(() => {
    if (!searchCityQuery.trim()) return allCitiesSorted;
    const q = searchCityQuery.toLowerCase().trim();
    return allCitiesSorted.filter(
      (c) => c.name.toLowerCase().includes(q) || c.province.toLowerCase().includes(q)
    );
  }, [searchCityQuery, allCitiesSorted]);

  // Real-time dynamic shipping calculation based on all cart items & Leopards matrix
  const shippingCalculation = useMemo(() => {
    return calculateCartLeopardsShipping({
      originCity: DEFAULT_ORIGIN_CITY,
      destinationCity: fields.city,
      items,
      serviceType,
      isCOD,
    });
  }, [fields.city, items, serviceType, isCOD]);

  function set(key: string, val: string) {
    setFields((f) => ({ ...f, [key]: val }));
    setErrorMsg(null);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    // Validation
    if (!fields.customer_name.trim() || !fields.city.trim() || !fields.address.trim()) {
      setErrorMsg("Please fill in your Name, City, and Complete Delivery Address.");
      return;
    }

    const cleanPhone = fields.phone.replace(/[\s-]/g, "");
    const phoneRegex = /^(03\d{9}|\+923\d{9})$/;
    if (!phoneRegex.test(cleanPhone)) {
      setErrorMsg("Please enter a valid Pakistani mobile number (e.g. 03241234567 or +923241234567).");
      return;
    }

    if (items.length === 0) {
      setErrorMsg("Your cart is empty. Please add items to place an order.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: fields.customer_name.trim(),
          phone: cleanPhone,
          city: fields.city.trim(),
          address: `${fields.address.trim()}${
            fields.notes.trim() ? ` (Note: ${fields.notes.trim()})` : ""
          } [Leopards ${shippingCalculation.serviceType.toUpperCase()} - ${shippingCalculation.zone.zoneCode} - Delivery: Rs.${shippingCalculation.shippingCharge}${isCOD ? ` - COD Fee: Rs.${shippingCalculation.codFee}` : " - Prepaid"}]`,
          items,
          total_amount: shippingCalculation.grandTotal,
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { success?: boolean; order?: Order; error?: string }
        | null;

      if (!response.ok || !payload?.success || !payload.order) {
        throw new Error(payload?.error || "Failed to place order. Please try again.");
      }

      const order = payload.order;
      setConfirmedOrder(order);
      if (onOrderSuccess) {
        onOrderSuccess(order);
      }
      clear();
    } catch (err: unknown) {
      console.error("Order submission error:", err);
      const msg = err instanceof Error ? err.message : "Failed to place order. Please try again.";
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  }

  // ─── Order Success Confirmation Screen ───────────────────────────────────
  if (confirmedOrder) {
    return (
      <OrderSuccessView
        order={confirmedOrder}
        onContinue={() => {
          setConfirmedOrder(null);
          if (onSuccess) onSuccess();
        }}
      />
    );
  }

  // ─── Direct Simplified Checkout Form ────────────────────────────────────
  const inputBase =
    "w-full bg-black/25 border border-gold/25 rounded-xl text-cream placeholder:text-cream/35 text-xs sm:text-sm focus:outline-none focus:border-gold/80 focus:bg-black/35 focus:ring-1 focus:ring-gold/50 transition-all";

  const zoneBadgeColor = {
    same_city: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
    same_province: "bg-sky-500/20 text-sky-300 border-sky-500/40",
    cross_province: "bg-amber-500/20 text-amber-300 border-amber-500/40",
    remote: "bg-purple-500/20 text-purple-300 border-purple-500/40",
  }[shippingCalculation.zone.zoneKey];

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 animate-in fade-in duration-200">
      {/* Step Header */}
      <div className="flex items-center justify-between pb-2 border-b border-gold/15">
        <div>
          <h3 className="font-serif text-base sm:text-lg font-bold text-cream flex items-center gap-1.5">
            <span>Fast Home Delivery</span>
          </h3>
          <p className="text-cream/50 text-[11px]">Direct dispatch via Leopards Courier Express</p>
        </div>
        <span
          className={`text-[10px] sm:text-[11px] font-bold px-2.5 py-1 rounded-full border ${zoneBadgeColor} flex items-center gap-1 shadow-sm`}
        >
          <span>{shippingCalculation.zone.zoneCode}</span>
        </span>
      </div>

      {errorMsg && (
        <div className="p-3 bg-red-500/15 border border-red-500/35 rounded-xl text-red-300 text-xs font-medium">
          ⚠️ {errorMsg}
        </div>
      )}

      {/* ── SECTION 1: Customer Info ────────────────────────── */}
      <div className="space-y-3 bg-forest-400/30 p-3.5 rounded-2xl border border-gold/15">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Full Name */}
          <div>
            <label className="text-cream/80 text-xs font-semibold block mb-1">
              Full Name <span className="text-gold">*</span>
            </label>
            <div className="relative">
              <input
                required
                type="text"
                placeholder="Muhammad Abdullah"
                value={fields.customer_name}
                onChange={(e) => set("customer_name", e.target.value)}
                className={`${inputBase} pl-8 pr-3 py-2.5`}
              />
              <User size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-cream/40" />
            </div>
          </div>

          {/* Mobile / WhatsApp */}
          <div>
            <label className="text-cream/80 text-xs font-semibold block mb-1">
              WhatsApp / Mobile <span className="text-gold">*</span>
            </label>
            <div className="relative">
              <input
                required
                type="tel"
                placeholder="03XXXXXXXXX"
                value={fields.phone}
                onChange={(e) => set("phone", e.target.value)}
                className={`${inputBase} pl-8 pr-3 py-2.5`}
              />
              <Phone size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-cream/40" />
            </div>
          </div>
        </div>

        {/* Destination City Selection: Dropdown includes ALL cities, Quick select has only TOP 8 */}
        <div>
          <label className="text-cream/80 text-xs font-semibold flex items-center justify-between mb-1">
            <span>
              Destination City <span className="text-gold">*</span>
            </span>
            <span className="text-gold text-[10px] font-medium">
              {shippingCalculation.zone.zoneDescription}
            </span>
          </label>

          <div className="relative" ref={cityDropdownRef}>
            <button
              type="button"
              onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
              className="w-full flex items-center justify-between bg-black/35 border border-gold/30 hover:border-gold/60 rounded-xl px-3 py-2.5 text-cream text-xs sm:text-sm focus:outline-none transition-all cursor-pointer shadow-inner"
            >
              <div className="flex items-center gap-2 truncate">
                <MapPin size={15} className="text-gold flex-shrink-0" />
                <span className="font-semibold text-cream">{fields.city}</span>
                <span className="text-[11px] text-cream/40">
                  ({shippingCalculation.zone.zoneCode})
                </span>
              </div>
              <ChevronDown
                size={16}
                className={`text-gold/70 transition-transform ${cityDropdownOpen ? "rotate-180" : ""}`}
              />
            </button>

            {/* Comprehensive Searchable City Dropdown (Contains ALL Pakistani cities) */}
            {cityDropdownOpen && (
              <div className="absolute left-0 right-0 top-full mt-1.5 bg-[#0e1c14] border border-gold/30 rounded-2xl shadow-2xl z-50 p-2.5 max-h-64 flex flex-col">
                <div className="relative mb-2 flex-shrink-0">
                  <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-cream/40" />
                  <input
                    type="text"
                    placeholder="Search all 120+ Pakistani cities..."
                    value={searchCityQuery}
                    onChange={(e) => setSearchCityQuery(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-xl pl-8 pr-3 py-2 text-xs text-cream placeholder:text-cream/30 focus:outline-none focus:border-gold"
                    autoFocus
                  />
                </div>

                <div className="overflow-y-auto space-y-1 pr-1 overscroll-contain">
                  {filteredCities.length === 0 ? (
                    <p className="text-xs text-cream/40 p-3 text-center">No matching city found</p>
                  ) : (
                    filteredCities.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => {
                          set("city", c.name);
                          setCityDropdownOpen(false);
                          setSearchCityQuery("");
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors cursor-pointer ${
                          fields.city.toLowerCase() === c.name.toLowerCase()
                            ? "bg-gold text-stone-950 font-bold"
                            : "hover:bg-white/10 text-cream/80"
                        }`}
                      >
                        <span className="font-medium">{c.name}</span>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full ${
                            fields.city.toLowerCase() === c.name.toLowerCase()
                              ? "bg-stone-950/20 text-stone-950 font-semibold"
                              : "bg-white/5 text-cream/40"
                          }`}
                        >
                          {c.isRemote ? "Remote Zone" : c.province}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Quick Select Buttons: ONLY TOP 8 CITIES, not all */}
          <div className="flex flex-wrap items-center gap-1.5 mt-2">
            <span className="text-[10px] text-cream/40">Quick:</span>
            {TOP_QUICK_CITIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => set("city", c)}
                className={`text-[10px] px-2 py-0.5 rounded-md border transition-all cursor-pointer ${
                  fields.city.toLowerCase() === c.toLowerCase()
                    ? "bg-gold text-stone-950 font-bold border-gold shadow-sm"
                    : "bg-white/5 hover:bg-gold/15 text-cream/70 hover:text-gold border-white/10"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Complete Delivery Address */}
        <div>
          <label className="text-cream/80 text-xs font-semibold block mb-1">
            Complete Delivery Address <span className="text-gold">*</span>
          </label>
          <div className="relative">
            <textarea
              required
              rows={2}
              placeholder="House / Flat #, Street #, Sector / Area / Landmark"
              value={fields.address}
              onChange={(e) => set("address", e.target.value)}
              className={`${inputBase} pl-8 pr-3 py-2 resize-none`}
            />
            <Home size={14} className="absolute left-2.5 top-2.5 text-cream/40" />
          </div>
        </div>

        {/* Delivery Note (Compact) */}
        <div>
          <label className="text-cream/50 text-[11px] block mb-1">Special Instructions (Optional)</label>
          <div className="relative">
            <input
              type="text"
              placeholder="e.g. Call before delivery, deliver after 2 PM"
              value={fields.notes}
              onChange={(e) => set("notes", e.target.value)}
              className={`${inputBase} pl-8 pr-3 py-2`}
            />
            <FileText size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-cream/35" />
          </div>
        </div>
      </div>

      {/* ── SECTION 2: Delivery Speed & Payment Toggles ─────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {/* Delivery Speed Options */}
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-cream/80 flex items-center gap-1">
            <Truck size={13} className="text-amber-400" /> Delivery Speed
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setServiceType("economy")}
              className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                serviceType === "economy"
                  ? "bg-amber-500/20 border-gold shadow-sm"
                  : "bg-black/20 border-white/10 text-cream/60 hover:border-white/20"
              }`}
            >
              <div className="font-bold text-xs text-cream">📦 Economy</div>
              <div className="text-[10px] text-gold font-semibold mt-0.5">3–5 Days</div>
            </button>

            <button
              type="button"
              onClick={() => setServiceType("express")}
              className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                serviceType === "express"
                  ? "bg-amber-500/20 border-gold shadow-sm"
                  : "bg-black/20 border-white/10 text-cream/60 hover:border-white/20"
              }`}
            >
              <div className="font-bold text-xs text-cream flex items-center gap-1">⚡ Express</div>
              <div className="text-[10px] text-amber-300 font-semibold mt-0.5">1–2 Days</div>
            </button>
          </div>
        </div>

        {/* Payment Options */}
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-cream/80 flex items-center gap-1">
            <Banknote size={13} className="text-green-400" /> Payment Method
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setIsCOD(true)}
              className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                isCOD
                  ? "bg-green-950/40 border-green-500/50 text-green-300 shadow-sm"
                  : "bg-black/20 border-white/10 text-cream/60 hover:border-white/20"
              }`}
            >
              <div className="font-bold text-xs flex items-center gap-1">
                <Banknote size={12} className="text-green-400" /> Cash on Delivery
              </div>
              <div className="text-[10px] text-green-300/80 mt-0.5">Pay at Doorstep</div>
            </button>

            <button
              type="button"
              onClick={() => setIsCOD(false)}
              className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                !isCOD
                  ? "bg-gold/15 border-gold/50 text-gold shadow-sm"
                  : "bg-black/20 border-white/10 text-cream/60 hover:border-white/20"
              }`}
            >
              <div className="font-bold text-xs flex items-center gap-1">
                <CreditCard size={12} className="text-gold" /> Bank Transfer
              </div>
              <div className="text-[10px] text-gold/80 mt-0.5">0% COD Fee</div>
            </button>
          </div>
        </div>
      </div>

      {/* ── SECTION 3: Clean, Attractive Order Summary ─────── */}
      <div className="p-3.5 sm:p-4 rounded-2xl border border-gold/25 bg-gradient-to-br from-forest-400/90 to-forest-300/80 shadow-lg space-y-2.5 text-xs">
        <div className="flex justify-between items-center text-cream/70">
          <span>Products Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items):</span>
          <span className="font-semibold text-cream">Rs. {total.toLocaleString()}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-cream/80 flex items-center gap-1">
            <Truck size={13} className="text-amber-400" />
            <span>Leopards Delivery ({fields.city}):</span>
          </span>
          <span className="font-bold text-amber-300">
            Rs. {shippingCalculation.shippingCharge.toLocaleString()}
          </span>
        </div>

        {shippingCalculation.isCOD && (
          <div className="flex justify-between items-center text-cream/70">
            <span className="flex items-center gap-1">
              <Banknote size={13} className="text-green-400" />
              <span>COD Handling Fee (1% min Rs. 50):</span>
            </span>
            <span className="font-semibold text-green-300">
              Rs. {shippingCalculation.codFee.toLocaleString()}
            </span>
          </div>
        )}

        <div className="border-t border-gold/25 pt-2 flex justify-between items-center">
          <div>
            <span className="text-xs sm:text-sm font-bold text-cream block">Total Amount:</span>
            <span className="text-[10px] text-cream/50">
              {shippingCalculation.isCOD ? "Pay cash to courier upon arrival" : "Prepaid order"}
            </span>
          </div>
          <span className="font-serif text-2xl sm:text-3xl font-black text-gold">
            Rs. {shippingCalculation.grandTotal.toLocaleString()}
          </span>
        </div>
      </div>

      {/* ── SECTION 4: High-Converting Order Button ────────── */}
      <div className="space-y-2 pt-1">
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:via-yellow-300 hover:to-amber-400 text-stone-950 font-black py-4 px-4 rounded-xl shadow-xl shadow-amber-500/35 border border-yellow-200/90 disabled:opacity-60 flex items-center justify-center gap-2 text-base sm:text-lg cursor-pointer hover:scale-[1.01] active:scale-[0.98] transition-all"
        >
          {loading ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              <span>Booking Order...</span>
            </>
          ) : (
            <>
              <span>
                Place Order — Rs. {shippingCalculation.grandTotal.toLocaleString()}
                {shippingCalculation.isCOD ? " (COD)" : ""}
              </span>
              <ArrowRight size={20} />
            </>
          )}
        </button>

        <p className="text-center text-[10px] text-cream/45">
          ✓ Open parcel inspection allowed before paying • Delivered by Leopards Courier
        </p>
      </div>

      <div className="flex items-center justify-center gap-4 text-[11px] text-cream/40 pt-1 pb-1">
        <span className="flex items-center gap-1"><ShieldCheck size={13} className="text-gold" /> PCSIR Certified</span>
        <span className="flex items-center gap-1"><ShoppingBag size={13} className="text-gold" /> Rs. 50,000 Guarantee</span>
      </div>
    </form>
  );
}
