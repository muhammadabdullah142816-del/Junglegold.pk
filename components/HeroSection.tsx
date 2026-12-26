import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Zap, ChevronDown } from "lucide-react";

function InstagramIcon({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export default function HeroSection() {
  const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923240917740";
  const ig = process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || "junglegoldofficials";
  const fb = process.env.NEXT_PUBLIC_FACEBOOK_PAGE || "junglegoldofficials";

  const defaultWaMsg = encodeURIComponent("Hi Jungle Gold! I want to order 100% pure raw wild honey.");

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden hex-pattern pt-20 pb-12">
      {/* Background image (preloaded LCP hero with high fetchpriority) */}
      <div className="absolute inset-0">
        <Image
          src="/hero-jar.jpg"
          alt="Jungle Gold wild honey jar in nature"
          fill
          className="object-cover opacity-35"
          priority
          fetchPriority="high"
          decoding="sync"
          quality={50}
          sizes="(max-width: 640px) 192px, 100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest/60 via-forest/40 to-forest" />
      </div>

      {/* Floating hex decorations */}
      <div className="absolute top-1/4 left-8 w-24 h-24 rounded-full border border-gold/20 animate-float opacity-30 hidden lg:block" />
      <div className="absolute bottom-1/3 right-12 w-16 h-16 rounded-full border border-gold/15 animate-float opacity-20 hidden lg:block" style={{ animationDelay: "2s" }} />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Scroll Down Indicator */}
        <a
          href="#products"
          aria-label="Scroll to Products"
          className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center justify-center min-w-[48px] min-h-[48px] p-2 text-gold hover:text-honey transition-colors"
        >
          <ChevronDown size={24} className="animate-bounce" />
        </a>

        {/* Top Fresh Harvest Badge */}
        <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full text-sm text-gold mb-6 border border-gold/30">
          <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
          Fresh Harvest — Limited Stock Available
        </div>

        {/* Main heading — paints immediately for fast LCP */}
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] sm:leading-[1.05] mb-4 sm:mb-6">
          <span className="gold-shimmer">100% Raw &amp;</span>
          <br />
          <span className="text-cream">Untreated</span>
          <br />
          <span className="text-gold/90">Wild Forest</span>
          <br />
          <span className="text-cream/90">Honey</span>
        </h1>

        {/* Urdu tagline */}
        <p className="urdu-text text-gold/85 text-base sm:text-lg mb-4">
          خالص شہد — براہ راست جنگل سے
        </p>

        {/* Subtext */}
        <p className="text-cream/70 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 max-w-xl mx-auto leading-relaxed">
          Cold-extracted from the ancient wild forests of Swat, Karak &amp; Attock.
          Zero heat. Zero additives. Just pure, wild honey the way nature intended.
        </p>

        {/* Social Instant Order Banner in Hero */}
        <div className="glass-card p-3.5 sm:p-5 rounded-2xl border border-gold/30 mb-6 sm:mb-8 max-w-2xl mx-auto shadow-2xl shadow-gold/10">
          <div className="flex items-center justify-center gap-1.5 text-gold text-xs sm:text-sm font-bold uppercase tracking-wider mb-3">
            <Zap size={15} className="text-amber-400 flex-shrink-0" />
            <span>Instant 1-Tap Ordering</span>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            <a
              href={`https://api.whatsapp.com/send?phone=${wa}&text=${defaultWaMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 bg-green-700 hover:bg-green-600 text-white font-bold py-2.5 sm:py-3 px-2 sm:px-4 rounded-xl text-xs sm:text-sm transition-all hover:scale-105 active:scale-95 shadow-md shadow-green-900/30"
            >
              <MessageCircle size={17} className="flex-shrink-0" />
              <span className="truncate">WhatsApp</span>
            </a>

            <a
              href={`https://ig.me/m/${ig}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 text-white font-bold py-2.5 sm:py-3 px-2 sm:px-4 rounded-xl text-xs sm:text-sm transition-all hover:scale-105 active:scale-95 shadow-md shadow-pink-900/30"
            >
              <InstagramIcon size={17} className="flex-shrink-0" />
              <span className="truncate">Instagram</span>
            </a>

            <a
              href={`https://m.me/${fb}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 sm:py-3 px-2 sm:px-4 rounded-xl text-xs sm:text-sm transition-all hover:scale-105 active:scale-95 shadow-md shadow-blue-900/30"
            >
              <FacebookIcon size={17} className="flex-shrink-0" />
              <span className="truncate">Messenger</span>
            </a>
          </div>
        </div>

        {/* Catalog CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center w-full max-w-sm sm:max-w-none mx-auto">
          <a
            href="#products"
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:via-yellow-300 hover:to-amber-400 text-stone-950 font-black px-8 py-4 rounded-full text-base sm:text-lg hover:scale-105 active:scale-95 transition-all text-center shadow-xl shadow-amber-500/40 border border-yellow-200/80 cursor-pointer"
          >
            🍯 Order Cash on Delivery
          </a>
          <Link
            href="/blog/pure-raw-honey-pakistan-buying-guide"
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 glass-card border border-gold/30 text-cream/85 hover:text-gold hover:border-gold/60 font-medium px-6 py-3.5 sm:py-4 rounded-full text-sm transition-all text-center"
          >
            Purity Guide (2026) →
          </Link>
        </div>

        {/* Trust stats */}
        <div className="mt-10 sm:mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 max-w-lg md:max-w-none mx-auto text-center">
          {[
            { val: "100%", label: "Raw & Unfiltered" },
            { val: "8+", label: "Forest Origins" },
            { val: "Rs.50K", label: "Purity Guarantee" },
            { val: "0", label: "Additives or Heat" },
          ].map((s) => (
            <div key={s.label} className="glass-card sm:bg-transparent p-3 sm:p-0 rounded-xl sm:rounded-none border border-white/5 sm:border-0 flex flex-col gap-0.5">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-gold">{s.val}</span>
              <span className="text-cream/60 text-[10px] sm:text-xs uppercase tracking-wider font-medium">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-forest to-transparent" />
    </section>
  );
}
