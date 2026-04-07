"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { siteConfig } from "@/data/content";
import { SectionHeading } from "@/components/SectionHeading";
import { SectionCanvas } from "@/components/section3d/SectionCanvas";
import { AboutAuraScene } from "@/components/section3d/AboutAuraScene";

export function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative py-20 md:py-28 section-tech overflow-hidden"
      aria-labelledby="about-heading"
    >
      {!reduceMotion ? (
        <SectionCanvas className="absolute inset-0 opacity-60 pointer-events-none">
          <AboutAuraScene />
        </SectionCanvas>
      ) : null}
      <div className="absolute inset-0 bg-grid-pattern bg-[length:44px_44px] opacity-[0.06] pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-72 h-72 -translate-y-1/2 rounded-full bg-nature-forest/10 blur-3xl pointer-events-none" />
      <div className="container mx-auto px-4 relative z-10">
        <SectionHeading id="about-heading" title="Tentang Saya" />
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-stretch gap-8 md:gap-10">
          <motion.div
            className="flex-shrink-0 flex justify-center md:justify-start"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={reduceMotion ? undefined : { y: -6, rotate: -1.5 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, type: "spring", stiffness: 180, damping: 18 }}
          >
            <motion.div
              className="relative w-48 h-48 md:w-56 md:h-56 rounded-2xl overflow-hidden border-2 border-energy-amber/40 shadow-2xl shadow-energy-orange/10 ring-2 ring-white/5"
              whileHover={reduceMotion ? undefined : { boxShadow: "0 22px 60px rgba(249, 115, 22, 0.24)" }}
            >
              <motion.div
                className="absolute inset-0 z-[1] bg-gradient-to-tr from-energy-orange/15 via-transparent to-nature-mint/10 pointer-events-none"
                initial={{ opacity: 0.35 }}
                whileHover={reduceMotion ? undefined : { opacity: 0.6 }}
              />
              <motion.div
                className="relative h-full w-full"
                whileHover={reduceMotion ? undefined : { scale: 1.08 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
              >
                <Image
                  src={siteConfig.profileImage}
                  alt={`Foto profil ${siteConfig.name}`}
                  fill
                  className="object-cover object-center"
                  sizes="224px"
                  priority
                  quality={100}
                  unoptimized
                />
              </motion.div>
            </motion.div>
          </motion.div>
          <motion.div
            className="flex-1 glass-panel p-6 md:p-8 text-center md:text-left border border-white/10 shadow-[0_20px_60px_rgba(15,23,42,0.28)] backdrop-blur-xl"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={reduceMotion ? undefined : { y: -4, scale: 1.01 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-energy-amber/20 bg-energy-amber/10 text-[11px] uppercase tracking-[0.22em] text-energy-amber/90 mb-4">
              Profil profesional
            </div>
            <p className="text-slate-300 text-lg leading-relaxed mb-5">{siteConfig.bio}</p>
            <p className="text-energy-amber font-semibold inline-flex items-center gap-2 flex-wrap justify-center md:justify-start">
              <span className="h-1 w-1 rounded-full bg-energy-amber" />
              {siteConfig.title} · {siteConfig.company}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
