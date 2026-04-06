"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { achievements } from "@/data/content";

type LightboxState = {
  achievementIndex: number;
  imageIndex: number;
} | null;

export function Achievements() {
  const [lightbox, setLightbox] = useState<LightboxState>(null);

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
      className="py-20 md:py-28 section-nature"
      aria-labelledby="achievements-heading"
    >
      <div className="container mx-auto px-4">
        <motion.h2
          id="achievements-heading"
          className="font-heading text-3xl md:text-4xl font-bold text-white mb-3 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Prestasi dan Sertifikasi
        </motion.h2>
        <div className="section-divider mb-12" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {achievements.map((item, i) => {
            const cover = item.images[0];
            return (
              <motion.article
                key={item.id}
                className="glass-panel rounded-xl overflow-hidden border-slate-600/50 hover:border-nature-mint/55 transition-all cursor-pointer hover:shadow-xl hover:shadow-nature-forest/10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                onClick={() => open(i)}
              >
                <div className="relative h-48 bg-tech-dark">
                  <Image
                    src={cover}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-tech-dark/90 to-transparent" />
                  <span className="absolute bottom-2 right-2 text-energy-amber text-sm font-medium">
                    {item.year}
                  </span>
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

                <div className="p-4">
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
              const item = achievements[lightbox.achievementIndex];
              const imgs = item.images;
              const src = imgs[lightbox.imageIndex];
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
                    <Image src={src} alt={`${item.title} - foto ${label}`} fill className="object-contain" sizes="90vw" />
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      className="p-2 rounded-full bg-tech-slate/80 hover:bg-tech-slate text-white"
                      onClick={onPrev}
                      aria-label="Sebelumnya"
                    >
                      <ChevronLeft />
                    </button>
                    <p className="text-white text-center text-sm font-heading">
                      {item.title} — {item.year} ({label})
                    </p>
                    <button
                      type="button"
                      className="p-2 rounded-full bg-tech-slate/80 hover:bg-tech-slate text-white"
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
