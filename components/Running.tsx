"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import {
  Trophy,
  Mountain,
  Zap,
  Waves,
  Activity,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { runningEvents } from "@/data/content";
import { SectionHeading } from "@/components/SectionHeading";
import { SectionCanvas } from "@/components/section3d/SectionCanvas";
import { RunningScene } from "@/components/section3d/RunningScene";

const typeConfig: Record<
  string,
  { icon: typeof Trophy; label: string; color: string }
> = {
  run: { icon: Zap, label: "Lari", color: "text-energy-orange" },
  pb: { icon: Trophy, label: "Personal Best", color: "text-energy-amber" },
  trail: { icon: Mountain, label: "Trail Run", color: "text-nature-forest" },
  hiking: { icon: Mountain, label: "Hiking", color: "text-nature-mint" },
  swim: { icon: Waves, label: "Renang", color: "text-energy-orange" },
  recovery: { icon: Activity, label: "Recovery", color: "text-energy-amber" },
};

type LightboxState = {
  hobbyIndex: number;
  imageIndex: number;
} | null;

export function Running() {
  const hobbyCards = runningEvents;
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const orbY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [30, -70]);
  const patternY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -45]);

  const close = () => setLightbox(null);

  const open = (hobbyIndex: number) => setLightbox({ hobbyIndex, imageIndex: 0 });

  const onPrev = () => {
    setLightbox((prev) => {
      if (!prev) return prev;
      const imgs = hobbyCards[prev.hobbyIndex].images;
      return {
        ...prev,
        imageIndex: (prev.imageIndex - 1 + imgs.length) % imgs.length,
      };
    });
  };

  const onNext = () => {
    setLightbox((prev) => {
      if (!prev) return prev;
      const imgs = hobbyCards[prev.hobbyIndex].images;
      return { ...prev, imageIndex: (prev.imageIndex + 1) % imgs.length };
    });
  };

  return (
    <section
      id="running"
      className="py-20 md:py-28 section-energy relative overflow-hidden"
      aria-labelledby="running-heading"
    >
      {!reduceMotion ? (
        <SectionCanvas className="absolute inset-0 opacity-55 pointer-events-none" camera={{ position: [0, 0, 9], fov: 44, near: 0.1, far: 120 }}>
          <RunningScene />
        </SectionCanvas>
      ) : null}
      <motion.div className="absolute inset-0 bg-topo-pattern opacity-30" style={{ y: patternY }} />
      <motion.div
        className="absolute -top-8 left-[8%] h-64 w-64 rounded-full bg-energy-orange/10 blur-3xl pointer-events-none"
        style={{ y: orbY }}
      />
      <div className="container mx-auto px-4 relative z-10">
        <SectionHeading id="running-heading" title="Hobi" dividerClassName="mb-6" />
        <motion.p
          className="text-slate-400 text-center mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Lari (ultra & marathon), history personal best, trail run, hiking, renang, dan recovery.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {hobbyCards.map((hobby, i) => {
            const config =
              typeConfig[hobby.type] ?? {
                icon: Trophy,
                label: hobby.type,
                color: "text-energy-amber",
              };
            const Icon = config.icon;
            return (
              <motion.article
                key={hobby.id}
                className="glass-panel rounded-xl p-6 border-slate-600/50 hover:border-energy-amber/50 transition-all cursor-pointer hover:shadow-xl hover:shadow-orange-900/10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={reduceMotion ? undefined : { y: -8, scale: 1.01 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                onClick={() => open(i)}
              >
                <motion.div
                  className={`inline-flex p-2 rounded-lg bg-tech-dark ${config.color}`}
                  whileHover={reduceMotion ? undefined : { rotate: -6, scale: 1.06 }}
                >
                  <Icon size={24} />
                </motion.div>

                <h3 className="font-heading text-lg font-semibold text-white mt-3">
                  {hobby.name}
                </h3>
                <p className="text-energy-amber font-medium text-sm mt-1">
                  {config.label}
                  {hobby.distance ? ` · ${hobby.distance}` : ""}
                </p>
                {hobby.date ? (
                  <p className="text-slate-500 text-sm">{hobby.date}</p>
                ) : null}
                {hobby.result ? (
                  <p className="text-nature-mint text-sm font-medium mt-2">
                    {hobby.result}
                  </p>
                ) : null}

                <div className="mt-4 grid grid-cols-3 gap-2">
                  {hobby.images.slice(0, 3).map((src, idx) => (
                    <motion.div
                      key={`${hobby.id}-img-${idx}`}
                      className="relative w-full h-20 rounded-lg overflow-hidden border border-white/10 bg-tech-dark/40"
                      whileHover={reduceMotion ? undefined : { y: -2, scale: 1.03 }}
                    >
                      <Image
                        src={src}
                        alt={`${hobby.name} - foto ${idx + 1}`}
                        fill
                        className="object-cover transition-transform duration-500 hover:scale-110"
                        sizes="33vw"
                      />
                    </motion.div>
                  ))}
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
              const hobby = hobbyCards[lightbox.hobbyIndex];
              const imgs = hobby.images;
              const src = imgs[lightbox.imageIndex];
              const config =
                typeConfig[hobby.type] ?? {
                  icon: Trophy,
                  label: hobby.type,
                  color: "text-energy-amber",
                };
              const label = `${lightbox.imageIndex + 1}/${imgs.length}`;
              return (
                <motion.div
                  initial={{ scale: 0.94, opacity: 0, y: 12 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.94, opacity: 0, y: 12 }}
                  className="relative max-w-5xl w-full"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="absolute inset-x-[10%] top-6 h-24 rounded-full bg-energy-orange/20 blur-3xl pointer-events-none" />
                  <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-tech-slate/70 backdrop-blur-2xl shadow-[0_30px_120px_rgba(2,6,23,0.6)]">
                    <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
                    <div className="absolute left-5 top-5 z-[2] inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/25 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-energy-amber backdrop-blur-md">
                      Motion frame
                    </div>
                    <div className="relative w-full aspect-video bg-tech-slate rounded-[28px] overflow-hidden">
                      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(245,158,11,0.12),transparent_40%,rgba(34,197,94,0.1))] z-[1] pointer-events-none" />
                      <Image
                        src={src}
                        alt={`${hobby.name} - foto ${label}`}
                        fill
                        className="object-contain"
                        sizes="90vw"
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur-xl">
                    <button
                      type="button"
                      className="p-2.5 rounded-full border border-white/10 bg-tech-slate/80 hover:bg-tech-slate text-white transition-colors"
                      onClick={onPrev}
                      aria-label="Sebelumnya"
                    >
                      <ChevronLeft size={22} />
                    </button>
                    <div className="text-center px-3">
                      <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-slate-400 mb-2">
                        Premium preview
                      </div>
                      <p className="text-white text-sm md:text-base font-heading">{hobby.name}</p>
                      <p className="text-slate-400 text-xs md:text-sm">{config.label}{hobby.distance ? ` · ${hobby.distance}` : ""} · Foto {label}</p>
                    </div>
                    <button
                      type="button"
                      className="p-2.5 rounded-full border border-white/10 bg-tech-slate/80 hover:bg-tech-slate text-white transition-colors"
                      onClick={onNext}
                      aria-label="Berikutnya"
                    >
                      <ChevronRight size={22} />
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
