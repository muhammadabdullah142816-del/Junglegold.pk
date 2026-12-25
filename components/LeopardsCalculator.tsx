"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import {
  Truck,
  Zap,
  MapPin,
  Clock,
  ShieldCheck,
  Search,
  Scale,
  CreditCard,
  Banknote,
  ChevronDown,
} from "lucide-react";
import {
  calculateLeopardsShipping,
  PAKISTAN_CITIES,
  TOP_QUICK_CITIES,
  getSpecsForSize,
  ServiceType,
  ShippingCalculationResult,
  DEFAULT_ORIGIN_CITY,
} from "@/lib/leopards";

interface LeopardsCalculatorProps {
  productPrice: number;
  quantity: number;
  sizeString: string;
  initialCity?: string;
  onCalculationChange?: (result: ShippingCalculationResult) => void;
  compact?: boolean;
}

export default function LeopardsCalculator({
  productPrice,
  quantity,
  sizeString,
  initialCity = "Lahore",
  onCalculationChange,
  compact = false,
}: LeopardsCalculatorProps) {
  const [destinationCity, setDestinationCity] = useState(initialCity);
  const [serviceType, setServiceType] = useState<ServiceType>("economy");
  const [isCOD, setIsCOD] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click (only attach listener while open)
  useEffect(() => {
    if (!dropdownOpen) return;
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownOpen]);

  // Search through all cities, or display full list sorted alphabetically
  const filteredCities = useMemo(() => {
    if (!searchQuery.trim()) {
      return [...PAKISTAN_CITIES].sort((a, b) => a.name.localeCompare(b.name));
    }
    const q = searchQuery.toLowerCase().trim();
    return PAKISTAN_CITIES.filter(
      (c) => c.name.toLowerCase().includes(q) || c.province.toLowerCase().includes(q)
    ).sort((a, b) => a.name.localeCompare(b.name));
  }, [searchQuery]);

  // Retrieve packaging specs based on jar size
  const specs = useMemo(() => getSpecsForSize(sizeString), [sizeString]);

  // Real-time calculation calculation
  const calculation = useMemo(() => {
    return calculateLeopardsShipping({
      originCity: DEFAULT_ORIGIN_CITY,
      destinationCity,
      actualWeightKg: specs.actualWeightKg,
      lengthCm: specs.lengthCm,
      widthCm: specs.widthCm,
      heightCm: specs.heightCm,
      quantity,
      serviceType,
      isCOD,
      productPricePKR: productPrice,
    });
  }, [destinationCity, specs, quantity, serviceType, isCOD, productPrice]);

  // Notify parent component of changes
  useEffect(() => {
    if (onCalculationChange) {
      onCalculationChange(calculation);
    }
  }, [calculation, onCalculationChange]);

  const zoneBadgeColor = {
    same_city: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
    same_province: "bg-sky-500/20 text-sky-300 border-sky-500/40",
    cross_province: "bg-amber-500/20 text-amber-300 border-amber-500/40",
    remote: "bg-purple-500/20 text-purple-300 border-purple-500/40",
  }[calculation.zone.zoneKey];

  return (
    <div
      className={`rounded-2xl border border-gold/25 bg-gradient-to-br from-forest-400/95 via-forest-300/85 to-[#0b1711] shadow-xl overflow-hidden backdrop-blur-md ${
        compact ? "p-3 sm:p-4 text-xs" : "p-4 sm:p-5 text-sm"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-gold/15">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center text-stone-950 font-bold shadow-md shadow-amber-500/20">
            <Truck size={17} />
          </div>
          <div>
            <div className="flex items-center gap-1.5 font-serif font-bold text-cream text-sm sm:text-base">
              <span>Leopards Delivery Calculator</span>
            </div>
            <p className="text-[11px] text-cream/50">
              Live 2026/2027 Rate Matrix • Origin:{" "}
              <strong className="text-gold/90">{DEFAULT_ORIGIN_CITY} Hub</strong>
            </p>
          </div>
        </div>

        {/* Zone Badge */}
        <span
          className={`text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full border ${zoneBadgeColor} flex items-center gap-1 shadow-sm`}
        >
          <span>{calculation.zone.zoneCode}:</span>
          <span className="hidden xs:inline">{calculation.zone.zoneDescription}</span>
        </span>
      </div>

      {/* Body Inputs */}
      <div className="space-y-3.5 pt-3">
        {/* 1. Destination City Selector (Searchable Dropdown) */}
        <div>
          <label className="text-cream/80 text-xs font-semibold flex items-center justify-between mb-1.5">
            <span className="flex items-center gap-1.5">
              <MapPin size={13} className="text-gold" /> Destination City
            </span>
            <span className="text-cream/40 text-[10px]">60+ Cities Supported</span>
          </label>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="w-full flex items-center justify-between bg-black/30 border border-gold/25 hover:border-gold/50 rounded-xl px-3.5 py-2.5 text-cream text-xs sm:text-sm focus:outline-none transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2 truncate">
                <MapPin size={15} className="text-gold flex-shrink-0" />
                <span className="font-medium text-cream">{destinationCity}</span>
                <span className="text-[11px] text-cream/40">
                  ({calculation.zone.zoneDescription})
                </span>
              </div>
              <ChevronDown
                size={16}
                className={`text-gold/70 transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
              />
            </button>

            {/* Dropdown Menu */}
            {dropdownOpen && (
              <div className="absolute left-0 right-0 top-full mt-1.5 bg-[#0f1f16] border border-gold/30 rounded-xl shadow-2xl z-50 p-2 max-h-60 overflow-y-auto">
                <div className="relative mb-2">
                  <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-cream/40" />
                  <input
                    type="text"
                    placeholder="Search any Pakistani city..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg pl-8 pr-3 py-1.5 text-xs text-cream placeholder:text-cream/30 focus:outline-none focus:border-gold"
                    autoFocus
                  />
                </div>

                <div className="space-y-1">
                  {filteredCities.length === 0 ? (
                    <p className="text-xs text-cream/40 p-2 text-center">No city found</p>
                  ) : (
                    filteredCities.map((city) => (
                      <button
                        key={city.name}
                        type="button"
                        onClick={() => {
                          setDestinationCity(city.name);
                          setDropdownOpen(false);
                          setSearchQuery("");
                        }}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between transition-colors ${
                          destinationCity.toLowerCase() === city.name.toLowerCase()
                            ? "bg-gold text-stone-950 font-bold"
                            : "hover:bg-white/10 text-cream/80"
                        }`}
                      >
                        <span>{city.name}</span>
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded ${
                            destinationCity.toLowerCase() === city.name.toLowerCase()
                              ? "bg-stone-950/20 text-stone-950"
                              : "bg-white/5 text-cream/40"
                          }`}
                        >
                          {city.isRemote ? "Remote Zone" : city.province}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Quick Select Buttons - Clean & Compact top hubs */}
          <div className="flex flex-wrap items-center gap-1.5 mt-2">
            <span className="text-[10px] text-cream/40">Quick:</span>
            {TOP_QUICK_CITIES.map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => setDestinationCity(city)}
                className={`text-[10px] px-2 py-0.5 rounded-md border transition-all cursor-pointer ${
                  destinationCity.toLowerCase() === city.toLowerCase()
                    ? "bg-gold text-stone-950 font-bold border-gold shadow-sm"
                    : "bg-white/5 hover:bg-gold/15 text-cream/70 hover:text-gold border-white/10"
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Courier Service Tier Selector (Economy vs Overnight Express) */}
        <div>
          <label className="text-cream/80 text-xs font-semibold flex items-center justify-between mb-1.5">
            <span className="flex items-center gap-1.5">
              <Zap size={13} className="text-amber-400" /> Courier Service Tier
            </span>
            <span className="text-cream/50 text-[10px]">Choose delivery speed</span>
          </label>

          <div className="grid grid-cols-2 gap-2">
            {/* Economy */}
            <button
              type="button"
              onClick={() => setServiceType("economy")}
              className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                serviceType === "economy"
                  ? "bg-gradient-to-r from-amber-500/20 to-gold/15 border-gold shadow-md"
                  : "bg-black/20 border-white/10 hover:border-white/20 text-cream/60"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-cream flex items-center gap-1">
                  📦 Economy
                </span>
                <span className="text-[10px] font-semibold text-gold">
                  Base: Rs. {calculation.serviceType === "economy" ? calculation.baseRate : "---"}
                </span>
              </div>
              <p className="text-[10px] text-cream/60 mt-1 flex items-center gap-1">
                <Clock size={11} className="text-gold/70" /> 3–5 Business Days
              </p>
            </button>

            {/* Overnight Express */}
            <button
              type="button"
              onClick={() => setServiceType("express")}
              className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                serviceType === "express"
                  ? "bg-gradient-to-r from-amber-500/20 to-gold/15 border-gold shadow-md"
                  : "bg-black/20 border-white/10 hover:border-white/20 text-cream/60"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-cream flex items-center gap-1">
                  ⚡ Express
                </span>
                <span className="text-[10px] font-semibold text-amber-300">
                  Base: Rs. {calculation.serviceType === "express" ? calculation.baseRate : "---"}
                </span>
              </div>
              <p className="text-[10px] text-cream/60 mt-1 flex items-center gap-1">
                <Clock size={11} className="text-amber-400" /> 1–2 Business Days
              </p>
            </button>
          </div>
        </div>

        {/* 3. Payment Option: COD vs Bank Transfer */}
        <div>
          <label className="text-cream/80 text-xs font-semibold flex items-center justify-between mb-1.5">
            <span className="flex items-center gap-1.5">
              <Banknote size={13} className="text-green-400" /> Payment &amp; COD Handling
            </span>
            <span className="text-[10px] text-cream/50">1% COD Surcharge (Min Rs. 50)</span>
          </label>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setIsCOD(true)}
              className={`p-2 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                isCOD
                  ? "bg-green-950/40 border-green-500/50 text-green-300 shadow-sm"
                  : "bg-black/20 border-white/10 text-cream/60 hover:border-white/20"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <Banknote size={14} className="text-green-400" />
                <span className="text-xs font-bold">Cash on Delivery</span>
              </div>
              <span className="text-[10px] bg-green-500/20 px-1.5 py-0.5 rounded font-bold">
                +Rs. {Math.max(50, Math.round(productPrice * quantity * 0.01))}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsCOD(false)}
              className={`p-2 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                !isCOD
                  ? "bg-gold/15 border-gold/50 text-gold shadow-sm"
                  : "bg-black/20 border-white/10 text-cream/60 hover:border-white/20"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <CreditCard size={14} className="text-gold" />
                <span className="text-xs font-bold">Prepaid / Bank</span>
              </div>
              <span className="text-[10px] bg-gold/20 px-1.5 py-0.5 rounded font-bold text-cream">
                Rs. 0 Fee
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 4. Dynamic Breakdown Card */}
      <div className="mt-4 pt-3.5 border-t border-gold/20 space-y-2 text-xs bg-black/30 p-3.5 rounded-xl border border-white/5">
        <div className="flex items-center justify-between text-cream/60 pb-1 border-b border-white/5">
          <span className="flex items-center gap-1">
            <Scale size={12} className="text-gold" /> Billable Weight:
          </span>
          <span className="font-mono text-cream font-medium">
            {calculation.totalWeightKg} kg{" "}
            <span className="text-cream/40">
              (Billed at {calculation.chargeableWeightKg} kg)
            </span>
          </span>
        </div>

        <div className="flex items-center justify-between text-cream/70">
          <span>
            Product Price ({quantity}x {sizeString}):
          </span>
          <span className="font-medium text-cream">Rs. {calculation.subtotal.toLocaleString()}</span>
        </div>

        <div className="flex items-center justify-between text-cream/80">
          <span className="flex items-center gap-1">
            <Truck size={12} className="text-amber-400" />
            <span>Leopards Shipping ({calculation.serviceType}):</span>
          </span>
          <span className="font-semibold text-amber-300">
            Rs. {calculation.shippingCharge.toLocaleString()}
          </span>
        </div>

        {calculation.isCOD && (
          <div className="flex items-center justify-between text-cream/70">
            <span className="flex items-center gap-1">
              <Banknote size={12} className="text-green-400" />
              <span>COD Handling Surcharge:</span>
            </span>
            <span className="text-green-300 font-medium">
              Rs. {calculation.codFee.toLocaleString()}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between text-cream/50 text-[11px] pt-0.5">
          <span className="flex items-center gap-1">
            <Clock size={11} className="text-gold" /> Estimated Delivery:
          </span>
          <span className="text-gold font-medium">{calculation.estimatedDays}</span>
        </div>

        {/* Grand Total */}
        <div className="pt-2 border-t border-gold/25 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-cream block">Total Amount:</span>
            <span className="text-[10px] text-cream/50">
              {calculation.isCOD ? "Payable on Delivery" : "Total with Delivery"}
            </span>
          </div>
          <div className="text-right">
            <span className="font-serif text-xl sm:text-2xl font-black text-gold">
              Rs. {calculation.grandTotal.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Trust Micro-Badge */}
      <div className="mt-2.5 flex items-center justify-center gap-2 text-[10px] text-cream/45">
        <ShieldCheck size={12} className="text-gold" />
        <span>Official Leopards Express Logistics Partnership • Live Tracking Provided</span>
      </div>
    </div>
  );
}
