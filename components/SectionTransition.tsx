"use client";

import { motion, useReducedMotion } from "framer-motion";

type SectionTransitionProps = {
  tone?: "amber" | "mint";
};

export function SectionTransition({ tone = "amber" }: SectionTransitionProps) {
  const reduceMotion = useReducedMotion();
  const glowClass = tone === "amber" ? "from-energy-orange/20 via-energy-amber/45 to-transparent" : "from-nature-forest/20 via-nature-mint/40 to-transparent";
  const beamClass = tone === "amber" ? "via-energy-amber/85" : "via-nature-mint/80";

  return (
    <div className="relative h-20 -my-6 overflow-hidden pointer-events-none" aria-hidden>
      <motion.div
        className={`absolute left-1/2 top-1/2 h-24 w-[42rem] max-w-[88vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r ${glowClass} blur-3xl`}
        initial={{ opacity: 0.35, scaleX: 0.86 }}
        whileInView={reduceMotion ? { opacity: 0.45 } : { opacity: [0.35, 0.65, 0.4], scaleX: [0.86, 1, 0.92] }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 2.4, ease: "easeInOut" }}
      />
      <motion.div
        className={`absolute left-1/2 top-1/2 h-px w-[34rem] max-w-[80vw] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent ${beamClass} to-transparent`}
        initial={{ opacity: 0, scaleX: 0.65 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true, amount: 0.55 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
