"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skills } from "@/data/content";
import { SectionHeading } from "@/components/SectionHeading";
import { SectionCanvas } from "@/components/section3d/SectionCanvas";
import { SkillsScene } from "@/components/section3d/SkillsScene";

export function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="py-20 md:py-28 section-nature relative overflow-hidden"
      aria-labelledby="skills-heading"
    >
      {!reduceMotion ? (
        <SectionCanvas
          className="absolute inset-0 opacity-50 pointer-events-none"
          camera={{ position: [0, 0, 8], fov: 44, near: 0.1, far: 100 }}
        >
          <SkillsScene />
        </SectionCanvas>
      ) : null}
      <div className="container mx-auto px-4 relative z-10">
        <SectionHeading id="skills-heading" title="Skills & Kompetensi" />
        <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
          {skills.map((skill, i) => (
            <motion.span
              key={skill.id}
              className={`px-4 py-2 rounded-full text-sm font-medium border backdrop-blur-sm cursor-default ${
                skill.category === "IT"
                  ? "bg-tech-slate/70 border-nature-mint/45 text-nature-mint hover:border-nature-mint/80 hover:shadow-lg hover:shadow-nature-forest/10"
                  : "bg-tech-slate/70 border-energy-amber/45 text-energy-amber hover:border-energy-amber/80 hover:shadow-lg hover:shadow-orange-900/10"
              }`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              {skill.name}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
