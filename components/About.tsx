"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { siteConfig } from "@/data/content";

export function About() {
  return (
    <section
      id="about"
      className="relative py-20 md:py-28 section-tech overflow-hidden"
      aria-labelledby="about-heading"
    >
      <div className="absolute inset-0 bg-grid-pattern bg-[length:44px_44px] opacity-[0.06] pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-72 h-72 -translate-y-1/2 rounded-full bg-nature-forest/10 blur-3xl pointer-events-none" />
      <div className="container mx-auto px-4 relative">
        <motion.h2
          id="about-heading"
          className="font-heading text-3xl md:text-4xl font-bold text-white mb-3 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Tentang Saya
        </motion.h2>
        <div className="section-divider mb-12" />
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-stretch gap-8 md:gap-10">
          <motion.div
            className="flex-shrink-0 flex justify-center md:justify-start"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-2xl overflow-hidden border-2 border-energy-amber/40 shadow-2xl shadow-energy-orange/10 ring-2 ring-white/5">
              <Image
                src={siteConfig.profileImage}
                alt={`Foto profil ${siteConfig.name}`}
                fill
                className="object-cover"
                sizes="224px"
                priority
              />
            </div>
          </motion.div>
          <motion.div
            className="flex-1 glass-panel p-6 md:p-8 text-center md:text-left"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-slate-300 text-lg leading-relaxed mb-4">{siteConfig.bio}</p>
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
