"use client";

/** Fallback latar hero (reduced motion / sambil canvas memuat). */
export function HeroBackdrop() {
  return (
    <div
      className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#0a1628] via-tech-dark to-nature-earth"
      aria-hidden
    >
      <div className="absolute inset-0 bg-grid-pattern bg-[length:52px_52px] opacity-[0.14] motion-safe:animate-grid-drift" />
      <div className="absolute inset-0 bg-gradient-to-t from-tech-dark/90 via-transparent to-tech-slate/30" />
      <div className="absolute bottom-0 left-0 right-0 h-[45%] opacity-35">
        <svg viewBox="0 0 1200 400" className="w-full h-full" preserveAspectRatio="none">
          <path
            d="M0,400 L0,250 L200,150 L400,220 L600,100 L800,180 L1000,80 L1200,200 L1200,400 Z"
            fill="currentColor"
            className="text-nature-forest"
          />
          <path
            d="M0,400 L0,280 L300,180 L500,260 L700,160 L900,240 L1200,120 L1200,400 Z"
            fill="currentColor"
            className="text-nature-earth"
          />
        </svg>
      </div>
    </div>
  );
}
