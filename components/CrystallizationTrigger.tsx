"use client";
import { useState } from "react";
import Image from "next/image";
import { X, Thermometer, Shield, Droplets } from "lucide-react";

function CrystallizationModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-card-dark rounded-2xl p-6 sm:p-8 max-w-lg w-full border border-gold/30 relative"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close crystallization modal"
          className="absolute top-4 right-4 text-cream/40 hover:text-gold transition-colors cursor-pointer"
        >
          <X size={20} />
        </button>

        <div className="mb-4">
          <Image
            src="/crystallization.jpg"
            alt="Raw honey crystallizing naturally"
            width={460}
            height={220}
            quality={75}
            className="w-full h-44 object-cover rounded-xl mb-5"
          />
        </div>

        <h3 className="font-serif text-2xl font-bold text-cream mb-2">
          Why Does Our Honey Crystallize?
        </h3>
        <p className="text-gold text-sm mb-5 italic">
          This is a <strong>sign of purity</strong>, not a defect.
        </p>

        <div className="space-y-4">
          <div className="flex gap-3">
            <div className="p-2 bg-gold/10 rounded-lg flex-shrink-0">
              <Shield size={18} className="text-gold" />
            </div>
            <p className="text-cream/70 text-sm leading-relaxed">
              Raw honey contains natural glucose that forms crystals over time. Processed honey is heated to prevent this — which destroys enzymes, antioxidants, and flavour.
            </p>
          </div>
          <div className="flex gap-3">
            <div className="p-2 bg-gold/10 rounded-lg flex-shrink-0">
              <Thermometer size={18} className="text-gold" />
            </div>
            <p className="text-cream/70 text-sm leading-relaxed">
              <strong className="text-cream">To reliquefy:</strong> Place the jar in warm water (not hot, max 40°C) for 15–20 minutes. Stir gently. Never microwave — it destroys the goodness.
            </p>
          </div>
          <div className="flex gap-3">
            <div className="p-2 bg-gold/10 rounded-lg flex-shrink-0">
              <Droplets size={18} className="text-gold" />
            </div>
            <p className="text-cream/70 text-sm leading-relaxed">
              Crystallized honey is equally nutritious. Many customers prefer it — it spreads like butter and has a deeper, richer flavour.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CrystallizationTrigger() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <>
      <div className="text-center">
        <p className="text-cream/55 text-xs sm:text-sm mb-3">
          Noticed your honey crystallizing?
        </p>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="min-h-[48px] inline-flex items-center gap-2 border border-gold/40 text-gold hover:bg-gold/10 px-5 sm:px-6 py-3 rounded-full text-xs sm:text-sm font-medium transition-all active:scale-95 cursor-pointer"
        >
          🔬 Learn About Natural Crystallization
        </button>
      </div>
      {modalOpen && <CrystallizationModal onClose={() => setModalOpen(false)} />}
    </>
  );
}
