"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/content";

const links = [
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
      <div className="container mx-auto px-4 flex items-center justify-between gap-4">
        <a
          href="#main-content"
          className="font-heading font-bold text-white text-sm md:text-base tracking-tight hover:text-energy-amber transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-energy-orange rounded-lg px-1"
        >
          <span className="text-energy-amber">◆</span> {siteConfig.name.split(" ")[0]}
        </a>

        <nav className="hidden lg:flex items-center gap-1 rounded-full glass-nav px-2 py-1.5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-1.5 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-full transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="lg:hidden glass-nav p-2.5 rounded-xl text-slate-200 hover:text-white"
          aria-expanded={open}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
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
                  className="py-3 px-4 rounded-xl text-lg text-slate-200 hover:bg-white/5 hover:text-energy-amber border border-transparent hover:border-white/10 transition-colors"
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
