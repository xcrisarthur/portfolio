"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
      <div className="absolute inset-0 bg-topo-pattern opacity-30" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.h2
          id="running-heading"
          className="font-heading text-3xl md:text-4xl font-bold text-white mb-3 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Hobi
        </motion.h2>
        <div className="section-divider mb-6" />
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
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                onClick={() => open(i)}
              >
                <div
                  className={`inline-flex p-2 rounded-lg bg-tech-dark ${config.color}`}
                >
                  <Icon size={24} />
                </div>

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
                    <div
                      key={`${hobby.id}-img-${idx}`}
                      className="relative w-full h-20 rounded-lg overflow-hidden border border-white/10 bg-tech-dark/40"
                    >
                      <Image
                        src={src}
                        alt={`${hobby.name} - foto ${idx + 1}`}
                        fill
                        className="object-cover"
                        sizes="33vw"
                      />
                    </div>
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button
              type="button"
              className="absolute top-4 right-4 text-white p-2 hover:bg-white/10 rounded-full"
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
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="relative max-w-4xl w-full max-h-[85vh]"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="relative w-full aspect-video bg-tech-slate rounded-lg overflow-hidden">
                    <Image
                      src={src}
                      alt={`${hobby.name} - foto ${label}`}
                      fill
                      className="object-contain"
                      sizes="90vw"
                    />
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      className="p-2 rounded-full bg-tech-slate/80 hover:bg-tech-slate text-white"
                      onClick={onPrev}
                      aria-label="Sebelumnya"
                    >
                      <ChevronLeft size={22} />
                    </button>
                    <p className="text-white text-center text-sm font-heading">
                      {hobby.name} ({config.label}) ({label})
                    </p>
                    <button
                      type="button"
                      className="p-2 rounded-full bg-tech-slate/80 hover:bg-tech-slate text-white"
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
