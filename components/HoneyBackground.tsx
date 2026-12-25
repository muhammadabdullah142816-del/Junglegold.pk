const PARTICLES = [
  { size: 3, left: "8%", top: "18%", duration: "13s", delay: "0s" },
  { size: 4, left: "22%", top: "64%", duration: "16s", delay: "1.5s" },
  { size: 3, left: "38%", top: "42%", duration: "14s", delay: "3s" },
  { size: 5, left: "54%", top: "78%", duration: "17s", delay: "2s" },
  { size: 3, left: "69%", top: "30%", duration: "15s", delay: "4s" },
  { size: 4, left: "83%", top: "58%", duration: "18s", delay: "1s" },
  { size: 3, left: "92%", top: "24%", duration: "14s", delay: "2.5s" },
];

export default function HoneyBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      {/* Lightweight radial-gradient ambient glows (no heavy GPU blur pass) */}
      <div
        className="absolute -top-24 -left-24 w-[48vw] h-[48vw] max-w-[620px] max-h-[620px] rounded-full opacity-35"
        style={{
          background:
            "radial-gradient(circle, rgba(212,175,55,0.22) 0%, rgba(212,175,55,0) 70%)",
        }}
      />
      <div
        className="absolute bottom-[5%] -right-24 w-[44vw] h-[44vw] max-w-[560px] max-h-[560px] rounded-full opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(232,160,32,0.2) 0%, rgba(232,160,32,0) 70%)",
        }}
      />

      {/* Deterministic CSS-only golden pollen particles */}
      <div className="absolute inset-0 hidden sm:block">
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-gold/60 will-change-transform"
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
              left: p.left,
              top: p.top,
              animation: `pollen-float-up ${p.duration} linear infinite`,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>
    </div>
  );
}
