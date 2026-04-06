"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/content";

export function Skills() {
  return (
    <section
      id="skills"
      className="py-20 md:py-28 section-nature"
      aria-labelledby="skills-heading"
    >
      <div className="container mx-auto px-4">
        <motion.h2
          id="skills-heading"
          className="font-heading text-3xl md:text-4xl font-bold text-white mb-3 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Skills & Kompetensi
        </motion.h2>
        <div className="section-divider mb-12" />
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
