"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#scope" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-[#2f2f2f]/80 bg-[#040404]/90 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-[#040404]/85 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Brand */}
        <a
          href="#top"
          className="flex items-center gap-2.5 font-display text-lg font-bold uppercase tracking-[0.12em] text-white"
        >
          <span className="animate-rec-blink h-2 w-2 rounded-full bg-[#f90313]" />
          <span>{PROFILE.name}</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="roll-btn text-sm font-medium text-[#d9d9d9] transition-colors hover:text-white"
            >
              <span className="roll-text">
                <span>{link.label}</span>
                <span>{link.label}</span>
              </span>
            </a>
          ))}
        </nav>

        {/* Right CTA + Mobile Button */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="roll-btn hidden border border-white/25 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#040404] transition-colors hover:border-[#f90313] hover:bg-[#f90313] hover:text-white sm:inline-flex"
          >
            <span className="roll-text">
              <span>Contact Us</span>
              <span>Contact Us</span>
            </span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#2f2f2f] bg-[#0e0e0e] text-white md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-[#2f2f2f] bg-[#040404] md:hidden"
          >
            <div className="flex flex-col px-5 py-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-[#2f2f2f]/60 py-3.5 font-display text-lg font-medium uppercase tracking-wider text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-4 bg-[#f90313] py-3.5 text-center text-xs font-semibold uppercase tracking-[0.14em] text-white"
              >
                Get In Touch
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
