"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/content";

const links = [
  { href: "#hero", label: "Hero" },
  { href: "#about", label: "Tentang" },
  { href: "#experience", label: "Pengalaman" },
  { href: "#achievements", label: "Prestasi" },
  { href: "#running", label: "Hobi" },
  { href: "#skills", label: "Kompetensi" },
  { href: "#contact", label: "Kontak" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<(typeof links)[number]["href"]>("#hero");
  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.25 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActiveHref(`#${visible.target.id}` as (typeof links)[number]["href"]);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.2, 0.35, 0.5, 0.7] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-[padding] duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
      initial={false}
      animate={{ y: 0 }}
    >
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-energy-orange via-energy-amber to-nature-mint"
        style={{ scaleX: progressScaleX }}
      />
      <div
        className={`container mx-auto px-4 flex items-center justify-between gap-4 rounded-2xl border transition-all duration-300 ${
          scrolled
            ? "border-white/10 bg-tech-dark/55 backdrop-blur-xl shadow-2xl shadow-black/20"
            : "border-transparent bg-transparent"
        }`}
      >
        <motion.a
          href="#main-content"
          className="font-heading font-bold text-white text-sm md:text-base tracking-tight hover:text-energy-amber transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-energy-orange rounded-lg px-1"
          whileHover={{ y: -1, scale: 1.02 }}
        >
          <span className="text-energy-amber">◆</span> {siteConfig.name.split(" ")[0]}
        </motion.a>

        <nav className="hidden lg:flex items-center gap-1 rounded-full glass-nav px-2 py-1.5 border border-white/10 shadow-[0_10px_40px_rgba(15,23,42,0.18)]">
          {links.map((l) => (
            <motion.a
              key={l.href}
              href={l.href}
              className={`px-3 py-1.5 text-sm rounded-full transition-colors relative ${
                activeHref === l.href
                  ? "text-white bg-white/8"
                  : "text-slate-300 hover:text-white hover:bg-white/5"
              }`}
              whileHover={{ y: -1 }}
            >
              <span className="relative z-10">{l.label}</span>
              {activeHref === l.href ? (
                <motion.span
                  layoutId="active-nav-pill"
                  className="absolute inset-0 rounded-full border border-energy-amber/30 bg-gradient-to-r from-energy-orange/10 via-energy-amber/10 to-transparent"
                  transition={{ type: "spring", stiffness: 280, damping: 28 }}
                />
              ) : null}
              <motion.span
                className="absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-energy-amber/80 to-transparent"
                initial={{ opacity: 0, scaleX: 0.4 }}
                animate={{ opacity: activeHref === l.href ? 1 : 0, scaleX: activeHref === l.href ? 1 : 0.4 }}
                whileHover={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.22 }}
              />
            </motion.a>
          ))}
        </nav>

        <motion.button
          type="button"
          className="lg:hidden glass-nav p-2.5 rounded-xl text-slate-200 hover:text-white"
          aria-expanded={open}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          onClick={() => setOpen((v) => !v)}
          whileTap={{ scale: 0.96 }}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </motion.button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="lg:hidden fixed inset-0 top-[72px] z-40 bg-tech-dark/95 backdrop-blur-xl border-t border-white/10"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <nav className="container mx-auto px-4 py-6 flex flex-col gap-1">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  className={`py-3 px-4 rounded-xl text-lg border transition-colors ${
                    activeHref === l.href
                      ? "text-white bg-white/5 border-energy-amber/25"
                      : "text-slate-200 hover:bg-white/5 hover:text-energy-amber border-transparent hover:border-white/10"
                  }`}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
