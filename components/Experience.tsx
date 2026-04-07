"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Briefcase } from "lucide-react";
import { experiences } from "@/data/content";
import { SectionHeading } from "@/components/SectionHeading";
import { SectionCanvas } from "@/components/section3d/SectionCanvas";
import { ExperienceScene } from "@/components/section3d/ExperienceScene";

export function Experience() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="py-20 md:py-28 section-tech relative overflow-hidden"
      aria-labelledby="experience-heading"
    >
      {!reduceMotion ? (
        <SectionCanvas className="absolute inset-0 opacity-45 pointer-events-none" camera={{ position: [0, 0, 8.5], fov: 44, near: 0.1, far: 100 }}>
          <ExperienceScene />
        </SectionCanvas>
      ) : null}
      <div className="container mx-auto px-4 relative z-10">
        <SectionHeading id="experience-heading" title="Pengalaman Kerja & Magang" />
        <div className="max-w-3xl mx-auto space-y-8">
          {experiences.map((exp, i) => (
            <motion.article
              key={exp.id}
              className="relative pl-8 md:pl-10 border-l-2 border-nature-mint/60 hover:border-l-energy-amber/60 transition-colors glass-panel py-6 pr-5 md:pr-8 rounded-r-2xl ml-1"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={reduceMotion ? undefined : { y: -6, boxShadow: "0 24px 60px rgba(15, 23, 42, 0.32)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <span className="absolute left-0 top-6 -translate-x-[9px] w-4 h-4 rounded-full bg-energy-amber shadow-lg shadow-energy-orange/40 ring-2 ring-tech-dark" />
              <div className="flex items-start gap-2 mb-1">
                <motion.div whileHover={reduceMotion ? undefined : { rotate: -8, scale: 1.08 }}>
                  <Briefcase className="text-nature-mint mt-0.5 flex-shrink-0" size={18} />
                </motion.div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-white">{exp.role}</h3>
                  <p className="text-energy-amber font-medium">{exp.company}</p>
                  <time className="text-slate-500 text-sm block" dateTime={exp.period}>{exp.period}</time>
                </div>
              </div>
              <p className="text-slate-400 mt-2">{exp.description}</p>

              {exp.images?.length ? (
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {exp.images.slice(0, 4).map((src, idx) => (
                    <motion.div
                      key={`${exp.id}-img-${idx}`}
                      className="relative h-28 md:h-32 rounded-lg overflow-hidden border border-slate-700/70"
                      whileHover={reduceMotion ? undefined : { y: -3, scale: 1.02 }}
                    >
                      <Image
                        src={src}
                        alt={`${exp.role} - foto ${idx + 1}`}
                        fill
                        className="object-cover transition-transform duration-500 hover:scale-110"
                        sizes="(max-width: 768px) 50vw, 25vw"
                      />
                    </motion.div>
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
