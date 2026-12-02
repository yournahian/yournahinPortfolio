"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { FRAME_PHILOSOPHY, PROFILE } from "@/data/portfolio";

export function PhilosophyAndCta() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (key: string, value: string) => {
    navigator.clipboard.writeText(value).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
  };

  return (
    <>
      {/* Clipzo: FRAME PHILOSOPHY ([ 001 ] [ 002 ] [ 003 ] + A 185 / C 105) */}
      <section className="border-t border-[#2f2f2f] bg-[#0e0e0e] py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          {/* Telemetry Header */}
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#2f2f2f] pb-8">
            <div>
              <div className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.2em] text-[#838383]">
                <span>A 185</span>
                <span>C 105</span>
              </div>
              <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.95] tracking-[-0.04em] text-white sm:text-6xl">
                FRAME PHILOSOPHY
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#a8a8a8]">
              Three principles behind every cut, transition, and sound layer we
              deliver.
            </p>
          </div>

          {/* 3-Column Sharp Architectural Grid */}
          <div className="mt-10 grid grid-cols-1 border-t border-l border-[#2f2f2f] md:grid-cols-3">
            {FRAME_PHILOSOPHY.map((item, idx) => (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="flex flex-col justify-between border-r border-b border-[#2f2f2f] bg-[#040404] p-7 sm:p-9"
              >
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em]">
                  <span className="text-[#838383]">{item.code}</span>
                  <span className="text-[#f90313]">{item.tag}</span>
                </div>

                <div className="mt-14">
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#a8a8a8]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Clipzo: SHAPE YOUR VISION INTO REALITY (Camera HUD CTA + Nahin Contact) */}
      <section
        id="contact"
        className="relative scroll-mt-20 border-t border-[#2f2f2f] bg-[#040404] py-28 sm:py-36"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          {/* Camera Telemetry Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[#2f2f2f] py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#838383]">
            <span>A 185</span>
            <span>C 105</span>
            <span className="flex items-center gap-1.5 text-white">
              <span className="animate-rec-blink h-1.5 w-1.5 rounded-full bg-[#f90313]" />
              1/250
            </span>
            <span>ISO 200</span>
            <span>F 20.8</span>
          </div>

          {/* Massive Centered CTA Headline */}
          <div className="mx-auto mt-16 max-w-4xl text-center">
            <h2 className="font-display text-4xl font-bold uppercase leading-[0.94] tracking-[-0.04em] text-white sm:text-6xl lg:text-8xl">
              SHAPE YOUR VISION
              <br />
              INTO REALITY
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[#a8a8a8] sm:text-base">
              From early concept to final export,{" "}
              <span className="text-white">{PROFILE.name}</span> works directly
              with creators and brands to craft visuals that resonate without
              unnecessary noise.
            </p>

            <div className="mt-9">
              <a
                href={PROFILE.socials.email.url}
                className="roll-btn border border-white bg-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#040404] transition-colors hover:border-[#f90313] hover:bg-[#f90313] hover:text-white"
              >
                <span className="roll-text">
                  <span>Get In Touch</span>
                  <span>Get In Touch</span>
                </span>
              </a>
            </div>
          </div>

          {/* Sleek Studio Contact Strip (Icon-first, no raw URL clutter) */}
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {/* X / Twitter */}
            <a
              href={PROFILE.socials.x.url}
              target="_blank"
              rel="noreferrer"
              className="group relative flex items-center justify-between gap-3 overflow-hidden border border-[#262626] bg-[#0b0b0b] px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-[#121212]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#262626] bg-[#141414] text-white transition-colors duration-300 group-hover:border-[#f90313] group-hover:bg-[#f90313]">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold tracking-wide text-white">
                    X (Twitter)
                  </p>
                  <p className="truncate text-xs text-[#8a8a8a] transition-colors group-hover:text-[#d9d9d9]">
                    Message on X
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#666666] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </a>

            {/* Telegram */}
            <a
              href={PROFILE.socials.telegram.url}
              target="_blank"
              rel="noreferrer"
              className="group relative flex items-center justify-between gap-3 overflow-hidden border border-[#262626] bg-[#0b0b0b] px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-[#121212]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#262626] bg-[#141414] text-white transition-colors duration-300 group-hover:border-[#f90313] group-hover:bg-[#f90313]">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold tracking-wide text-white">
                    Telegram
                  </p>
                  <p className="truncate text-xs text-[#8a8a8a] transition-colors group-hover:text-[#d9d9d9]">
                    Direct Chat
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#666666] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </a>

            {/* Discord (One-click copy with smooth feedback) */}
            <button
              type="button"
              onClick={() => handleCopy("dc", PROFILE.socials.discord.handle)}
              className="group relative flex items-center justify-between gap-3 overflow-hidden border border-[#262626] bg-[#0b0b0b] px-5 py-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-[#121212]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#262626] bg-[#141414] text-white transition-colors duration-300 group-hover:border-[#f90313] group-hover:bg-[#f90313]">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold tracking-wide text-white">
                    Discord
                  </p>
                  <p className="truncate text-xs text-[#8a8a8a] transition-colors group-hover:text-[#d9d9d9]">
                    {copiedKey === "dc" ? "Copied: yournahin" : "Copy Username"}
                  </p>
                </div>
              </div>
              {copiedKey === "dc" ? (
                <Check className="h-4 w-4 shrink-0 text-[#f90313]" />
              ) : (
                <Copy className="h-3.5 w-3.5 shrink-0 text-[#666666] transition-colors group-hover:text-white" />
              )}
            </button>

            {/* Email */}
            <a
              href={PROFILE.socials.email.url}
              className="group relative flex items-center justify-between gap-3 overflow-hidden border border-[#262626] bg-[#0b0b0b] px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-[#121212]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#262626] bg-[#141414] text-white transition-colors duration-300 group-hover:border-[#f90313] group-hover:bg-[#f90313]">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-none stroke-current stroke-2">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold tracking-wide text-white">
                    Email
                  </p>
                  <p className="truncate text-xs text-[#8a8a8a] transition-colors group-hover:text-[#d9d9d9]">
                    Project Inquiry
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#666666] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
