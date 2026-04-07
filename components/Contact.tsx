"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Mail, Phone, MapPin, Instagram, Linkedin } from "lucide-react";
import { siteConfig } from "@/data/content";
import { SectionHeading } from "@/components/SectionHeading";
import { SectionCanvas } from "@/components/section3d/SectionCanvas";
import { ContactScene } from "@/components/section3d/ContactScene";

export function Contact() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="py-20 md:py-28 section-tech relative overflow-hidden"
      aria-labelledby="contact-heading"
    >
      {!reduceMotion ? (
        <SectionCanvas className="absolute inset-0 opacity-50 pointer-events-none" camera={{ position: [0, 0, 8], fov: 44, near: 0.1, far: 100 }}>
          <ContactScene />
        </SectionCanvas>
      ) : null}
      <div className="container mx-auto px-4 relative z-10">
        <SectionHeading id="contact-heading" title="Kontak" dividerClassName="mb-6" />
        <motion.p
          className="text-slate-400 text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Hubungi saya melalui email, telepon, atau media sosial.
        </motion.p>
        <div className="max-w-2xl mx-auto space-y-6">
          <motion.a
            href={`mailto:${siteConfig.email}`}
            className="flex items-center gap-4 p-4 rounded-xl glass-panel border-slate-600/50 hover:border-energy-amber/45 transition-all text-slate-300 hover:text-white hover:shadow-lg hover:shadow-orange-900/10"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={reduceMotion ? undefined : { y: -4, scale: 1.01 }}
            viewport={{ once: true }}
          >
            <Mail className="text-energy-amber flex-shrink-0" size={24} />
            <span>{siteConfig.email}</span>
          </motion.a>
          <motion.a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-4 p-4 rounded-xl glass-panel border-slate-600/50 hover:border-energy-amber/45 transition-all text-slate-300 hover:text-white hover:shadow-lg hover:shadow-orange-900/10"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={reduceMotion ? undefined : { y: -4, scale: 1.01 }}
            viewport={{ once: true }}
          >
            <Phone className="text-energy-amber flex-shrink-0" size={24} />
            <span>{siteConfig.phone}</span>
          </motion.a>
          <motion.div
            className="flex items-center gap-4 p-4 rounded-xl glass-panel border-slate-600/50 text-slate-300"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={reduceMotion ? undefined : { y: -4, scale: 1.01 }}
            viewport={{ once: true }}
          >
            <MapPin className="text-energy-amber flex-shrink-0" size={24} />
            <span>{siteConfig.location}</span>
          </motion.div>
          <div className="flex gap-4 pt-4 justify-center">
            <motion.a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-tech-slate border border-slate-600 hover:border-energy-amber/50 text-slate-300 hover:text-energy-amber transition-colors"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={reduceMotion ? undefined : { y: -3, scale: 1.03 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              viewport={{ once: true }}
            >
              <Instagram size={20} />
              Instagram
            </motion.a>
            <motion.a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl glass-pill border-slate-600/50 hover:border-energy-amber/50 text-slate-300 hover:text-energy-amber transition-all hover:scale-[1.02]"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={reduceMotion ? undefined : { y: -3, scale: 1.03 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              viewport={{ once: true }}
            >
              <Linkedin size={20} />
              LinkedIn
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
