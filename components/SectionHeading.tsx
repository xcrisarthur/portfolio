"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type SectionHeadingProps = {
  id: string;
  title: string;
  subtitle?: ReactNode;
  dividerClassName?: string;
};

export function SectionHeading({ id, title, subtitle, dividerClassName = "mb-12" }: SectionHeadingProps) {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <motion.div
        className="relative inline-flex flex-col items-center w-full"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
      >
        <motion.div
          className="absolute top-1/2 h-16 w-56 -translate-y-1/2 rounded-full bg-energy-amber/10 blur-3xl"
          initial={{ opacity: 0.25, scale: 0.85 }}
          whileInView={reduceMotion ? { opacity: 0.3 } : { opacity: [0.24, 0.46, 0.28], scale: [0.85, 1, 0.92] }}
          viewport={{ once: true }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
        />
        <motion.h2
          id={id}
          className="relative font-heading text-3xl md:text-4xl font-bold text-white mb-3 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="bg-gradient-to-r from-white via-white to-energy-amber/90 bg-clip-text text-transparent">{title}</span>
        </motion.h2>
        <motion.div
          className="absolute top-full mt-1 h-px w-40 bg-gradient-to-r from-transparent via-white/45 to-transparent"
          initial={{ opacity: 0, scaleX: 0.5 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.08 }}
        />
      </motion.div>
      {subtitle ? subtitle : null}
      <div className={`section-divider ${dividerClassName}`} />
    </>
  );
}
