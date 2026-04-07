"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { achievements } from "@/data/content";
import { SectionHeading } from "@/components/SectionHeading";
import { SectionCanvas } from "@/components/section3d/SectionCanvas";
import { AchievementsScene } from "@/components/section3d/AchievementsScene";

type LightboxState = {
  achievementIndex: number;
  imageIndex: number;
} | null;

export function Achievements() {
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const orbY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-30, 60]);
  const gridY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [20, -40]);

  const open = (achievementIndex: number) =>
    setLightbox({ achievementIndex, imageIndex: 0 });

  const close = () => setLightbox(null);

  const onPrev = () => {
    if (!lightbox) return;
    const imgs = achievements[lightbox.achievementIndex].images;
    setLightbox((prev) => {
      if (!prev) return prev;
      const nextIndex = (prev.imageIndex - 1 + imgs.length) % imgs.length;
      return { ...prev, imageIndex: nextIndex };
    });
  };

  const onNext = () => {
    if (!lightbox) return;
    const imgs = achievements[lightbox.achievementIndex].images;
    setLightbox((prev) => {
      if (!prev) return prev;
      const nextIndex = (prev.imageIndex + 1) % imgs.length;
      return { ...prev, imageIndex: nextIndex };
    });
  };

  return (
    <section
      id="achievements"
      className="py-20 md:py-28 section-nature relative overflow-hidden"
      aria-labelledby="achievements-heading"
    >
      {!reduceMotion ? (
        <SectionCanvas className="absolute inset-0 opacity-55 pointer-events-none" camera={{ position: [0, 0, 8.5], fov: 42, near: 0.1, far: 100 }}>
          <AchievementsScene />
        </SectionCanvas>
      ) : null}
      <motion.div
        className="absolute -top-16 right-[8%] h-56 w-56 rounded-full bg-energy-amber/10 blur-3xl pointer-events-none"
        style={{ y: orbY }}
      />
      <motion.div
        className="absolute inset-0 bg-grid-pattern bg-[length:48px_48px] opacity-[0.05] pointer-events-none"
        style={{ y: gridY }}
      />
      <div className="container mx-auto px-4 relative z-10">
        <SectionHeading id="achievements-heading" title="Prestasi dan Sertifikasi" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {achievements.map((item, i) => {
            const cover = item.images[0];
            return (
              <motion.article
                key={item.id}
                className="glass-panel rounded-xl overflow-hidden border-slate-600/50 hover:border-nature-mint/55 transition-all cursor-pointer hover:shadow-xl hover:shadow-nature-forest/10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={reduceMotion ? undefined : { y: -8, scale: 1.01 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                onClick={() => open(i)}
              >
                <div className="relative h-48 bg-tech-dark">
                  <Image
                    src={cover}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-tech-dark/90 via-tech-dark/35 to-transparent" />
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(245,158,11,0.08),transparent_38%,rgba(34,197,94,0.08))]" />
                  <time className="absolute bottom-2 right-2 text-energy-amber text-sm font-medium" dateTime={item.year}>
                    {item.year}
                  </time>
                  <div className="absolute left-3 top-3 flex gap-2">
                    {item.images.slice(0, 3).map((src, idx) => (
                      <div
                        key={`${item.id}-thumb-${idx}`}
                        className="relative w-10 h-10 rounded-md overflow-hidden border border-white/15 bg-black/10"
                      >
                        <Image
                          src={src}
                          alt={`${item.title} - foto ${idx + 1}`}
                          fill
                          className="object-cover"
                          sizes="40px"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 relative">
                  <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  <h3 className="font-heading text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 text-sm mt-1">{item.description}</p>
                  <p className="text-slate-500 text-xs mt-2">
                    Klik untuk melihat semua foto ({item.images.length})
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.16),transparent_30%),rgba(2,6,23,0.92)] backdrop-blur-xl p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button
              type="button"
              className="absolute top-4 right-4 text-white p-2.5 hover:bg-white/10 rounded-full border border-white/10 bg-white/5"
              onClick={close}
              aria-label="Tutup"
            >
              <X size={28} />
            </button>

            {(() => {
              const item = achievements[lightbox.achievementIndex];
              const imgs = item.images;
              const src = imgs[lightbox.imageIndex];
              const label = `${lightbox.imageIndex + 1}/${imgs.length}`;
              return (
                <motion.div
                  initial={{ scale: 0.94, opacity: 0, y: 12 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.94, opacity: 0, y: 12 }}
                  className="relative max-w-5xl w-full"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="absolute inset-x-[10%] top-6 h-24 rounded-full bg-energy-amber/20 blur-3xl pointer-events-none" />
                  <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-tech-slate/70 backdrop-blur-2xl shadow-[0_30px_120px_rgba(2,6,23,0.6)]">
                    <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
                    <div className="absolute left-5 top-5 z-[2] inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/25 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-energy-amber backdrop-blur-md">
                      Showcase
                    </div>
                    <div className="relative w-full aspect-video bg-tech-slate rounded-[28px] overflow-hidden">
                      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(245,158,11,0.12),transparent_40%,rgba(34,197,94,0.1))] z-[1] pointer-events-none" />
                      <Image src={src} alt={`${item.title} - foto ${label}`} fill className="object-contain" sizes="90vw" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur-xl">
                    <button
                      type="button"
                      className="p-2.5 rounded-full border border-white/10 bg-tech-slate/80 hover:bg-tech-slate text-white transition-colors"
                      onClick={onPrev}
                      aria-label="Sebelumnya"
                    >
                      <ChevronLeft />
                    </button>
                    <div className="text-center px-3">
                      <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-slate-400 mb-2">
                        Gallery view
                      </div>
                      <p className="text-white text-sm md:text-base font-heading">{item.title}</p>
                      <p className="text-slate-400 text-xs md:text-sm">{item.year} · Foto {label}</p>
                    </div>
                    <button
                      type="button"
                      className="p-2.5 rounded-full border border-white/10 bg-tech-slate/80 hover:bg-tech-slate text-white transition-colors"
                      onClick={onNext}
                      aria-label="Berikutnya"
                    >
                      <ChevronRight />
                    </button>
                  </div>
                </motion.div>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
