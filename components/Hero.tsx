"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { Building2, ChevronDown, Cpu, MapPin } from "lucide-react";
import { siteConfig } from "@/data/content";
import { HeroBackdrop } from "@/components/hero/HeroBackdrop";

const HeroCanvas = dynamic(
  () => import("@/components/hero/HeroCanvas").then((m) => m.HeroCanvas),
  { ssr: false, loading: () => <HeroBackdrop /> }
);

const pillContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.85 },
  },
};

const pillItem = {
  hidden: { opacity: 0, y: 14, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 380, damping: 28 },
  },
};

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 pb-16"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0 z-0">
        {reduceMotion ? <HeroBackdrop /> : <HeroCanvas />}
        <div
          className="absolute inset-0 z-[1] bg-gradient-to-b from-tech-dark/75 via-tech-slate/20 to-tech-dark pointer-events-none"
          aria-hidden
        />
        <div
          className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_90%_60%_at_50%_-10%,rgba(234,88,12,0.14),transparent_55%)] pointer-events-none"
          aria-hidden
        />
        <div
          className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_50%_40%_at_80%_80%,rgba(34,197,94,0.08),transparent)] pointer-events-none"
          aria-hidden
        />
      </div>

      <div className="relative z-10 text-center px-4 container mx-auto max-w-4xl">
        <motion.div
          className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] px-6 py-10 md:px-10 md:py-12 shadow-[0_30px_120px_rgba(2,6,23,0.45)] backdrop-blur-xl"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
          <div className="absolute -top-24 right-0 h-48 w-48 rounded-full bg-energy-orange/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 left-0 h-48 w-48 rounded-full bg-nature-mint/10 blur-3xl pointer-events-none" />

          <motion.p
            className="text-nature-mint/90 text-xs md:text-sm font-medium tracking-[0.35em] uppercase mb-4"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            IT · Run · Hiking · Gym
          </motion.p>

          <motion.h1
            id="hero-heading"
            className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 drop-shadow-lg"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            {siteConfig.name}
          </motion.h1>

          <motion.p
            className="text-energy-amber text-xl md:text-2xl font-semibold mb-2"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
          >
            {siteConfig.title}
          </motion.p>

          <motion.p
            className="text-slate-400 text-base md:text-lg mb-8 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
          >
            {siteConfig.tagline}
          </motion.p>

          <motion.ul
            className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10 list-none p-0 m-0"
            variants={pillContainer}
            initial="hidden"
            animate="show"
            aria-label="Ringkasan profil"
          >
            <motion.li variants={pillItem}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pill text-sm text-slate-200 border border-white/10 shadow-[0_10px_30px_rgba(15,23,42,0.18)]">
                <Building2 className="text-energy-amber shrink-0" size={16} aria-hidden />
                {siteConfig.company}
              </span>
            </motion.li>
            <motion.li variants={pillItem}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pill text-sm text-slate-200 border border-white/10 shadow-[0_10px_30px_rgba(15,23,42,0.18)]">
                <Cpu className="text-nature-mint shrink-0" size={16} aria-hidden />
                Dev & security mindset
              </span>
            </motion.li>
            <motion.li variants={pillItem}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pill text-sm text-slate-200 border border-white/10 shadow-[0_10px_30px_rgba(15,23,42,0.18)]">
                <MapPin className="text-energy-amber shrink-0" size={16} aria-hidden />
                {siteConfig.location}
              </span>
            </motion.li>
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.5 }}
            className="flex flex-wrap justify-center gap-3"
          >
            <motion.a
              href="#about"
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-energy-orange to-energy-amber text-white font-semibold shadow-lg shadow-orange-900/30 hover:shadow-orange-600/25 hover:scale-[1.02] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-energy-amber focus-visible:ring-offset-2 focus-visible:ring-offset-tech-dark"
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              Kenali saya
            </motion.a>
            <motion.a
              href="#experience"
              className="px-7 py-3.5 rounded-xl glass-pill font-semibold text-slate-100 border border-white/15 hover:border-energy-amber/50 hover:text-energy-amber transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-energy-orange"
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              Jalur karier
            </motion.a>
            <motion.a
              href="#contact"
              className="px-7 py-3.5 rounded-xl border border-slate-500/80 text-slate-300 font-medium hover:border-energy-amber hover:text-energy-amber transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-energy-orange"
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              Kontak
            </motion.a>
          </motion.div>
        </motion.div>

        {!reduceMotion ? (
          <motion.p
            className="mt-8 text-xs text-slate-500 max-w-md mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
          >
            Gerakkan pointer untuk parallax halus pada grid 3D · tema jalur & infrastruktur digital
          </motion.p>
        ) : null}
      </div>

      <motion.a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-slate-500 hover:text-energy-amber transition-colors text-xs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        aria-label="Scroll ke bagian tentang"
      >
        <span className="sr-only">Lanjut ke konten</span>
        <span className="hidden sm:inline">Gulir</span>
        <motion.span
          className="flex h-9 w-6 rounded-full border-2 border-current justify-center pt-2"
          animate={reduceMotion ? undefined : { y: [0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="w-4 h-4" aria-hidden />
        </motion.span>
      </motion.a>
    </section>
  );
}
