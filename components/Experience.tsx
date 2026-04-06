"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Briefcase } from "lucide-react";
import { experiences } from "@/data/content";

export function Experience() {
  return (
    <section
      id="experience"
      className="py-20 md:py-28 section-tech"
      aria-labelledby="experience-heading"
    >
      <div className="container mx-auto px-4">
        <motion.h2
          id="experience-heading"
          className="font-heading text-3xl md:text-4xl font-bold text-white mb-3 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Pengalaman Kerja & Magang
        </motion.h2>
        <div className="section-divider mb-12" />
        <div className="max-w-3xl mx-auto space-y-8">
          {experiences.map((exp, i) => (
            <motion.article
              key={exp.id}
              className="relative pl-8 md:pl-10 border-l-2 border-nature-mint/60 hover:border-l-energy-amber/60 transition-colors glass-panel py-6 pr-5 md:pr-8 rounded-r-2xl ml-1"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <span className="absolute left-0 top-6 -translate-x-[9px] w-4 h-4 rounded-full bg-energy-amber shadow-lg shadow-energy-orange/40 ring-2 ring-tech-dark" />
              <div className="flex items-start gap-2 mb-1">
                <Briefcase className="text-nature-mint mt-0.5 flex-shrink-0" size={18} />
                <div>
                  <h3 className="font-heading text-xl font-semibold text-white">{exp.role}</h3>
                  <p className="text-energy-amber font-medium">{exp.company}</p>
                  <p className="text-slate-500 text-sm">{exp.period}</p>
                </div>
              </div>
              <p className="text-slate-400 mt-2">{exp.description}</p>

              {exp.images?.length ? (
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {exp.images.slice(0, 4).map((src, idx) => (
                    <div
                      key={`${exp.id}-img-${idx}`}
                      className="relative h-28 md:h-32 rounded-lg overflow-hidden border border-slate-700/70"
                    >
                      <Image
                        src={src}
                        alt={`${exp.role} - foto ${idx + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 50vw, 25vw"
                      />
                    </div>
                  ))}
                </div>
              ) : null}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
