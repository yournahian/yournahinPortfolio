"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { VIDEO_WORKS, VideoWork } from "@/data/portfolio";
import { LoopingVideo } from "./LoopingVideo";

interface ScopeAndStorySectionProps {
  onOpenLightbox: (work: VideoWork) => void;
}

const HIRE_SERVICES = [
  {
    title: "AI Short Films",
    description: "Story-led films made with AI, from script to final cut.",
  },
  {
    title: "Brand & Product Ads",
    description: "Launch films and product spots without a camera crew.",
  },
  {
    title: "Reels / Shorts Editing",
    description: "Vertical edits built to hold attention past the first second.",
  },
  {
    title: "Voice & Sound Design",
    description: "AI voice, music and sound that make it feel real.",
  },
];

export function ScopeAndStorySection({ onOpenLightbox }: ScopeAndStorySectionProps) {
  const slides = VIDEO_WORKS.slice(0, 5);
  const [slideIdx, setSlideIdx] = useState(0);
  const current = slides[slideIdx];

  const prevSlide = () =>
    setSlideIdx((i) => (i - 1 + slides.length) % slides.length);
  const nextSlide = () => setSlideIdx((i) => (i + 1) % slides.length);

  return (
    <>
      {/* Solo Creator Services: What you can hire me for. */}
      <section
        id="scope"
        className="scroll-mt-20 border-t border-[#2f2f2f] bg-[#111113] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-6xl">
              What you can hire me for.
            </h2>
            <p className="mt-4 text-base text-[#d4d4d8] sm:text-lg">
              One person. Script to final cut.
            </p>
          </motion.div>

          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {HIRE_SERVICES.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="rounded-2xl border border-white/[0.06] bg-[#040404] p-7 transition-colors duration-300 hover:border-white/20 sm:p-8"
              >
                <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#a1a1aa]">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Clipzo: CAPTURE YOUR STORY — Full-Bleed Viewfinder Video Slider */}
      <section className="relative border-t border-[#2f2f2f] bg-[#040404] py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="relative overflow-hidden border border-[#2f2f2f] bg-[#0a0a0a]">
            {/* Background Video */}
            <div className="relative aspect-[16/10] w-full sm:aspect-[16/9] lg:aspect-[21/10]">
              <LoopingVideo
                key={current.src}
                src={current.src}
                className="h-full w-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040404] via-[#040404]/45 to-[#040404]/60" />

              {/* 4 Corner Viewfinder Brackets */}
              <div className="pointer-events-none absolute inset-4 sm:inset-8">
                <span className="absolute top-0 left-0 h-6 w-6 border-t-2 border-l-2 border-white/60" />
                <span className="absolute top-0 right-0 h-6 w-6 border-t-2 border-r-2 border-white/60" />
                <span className="absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 border-white/60" />
                <span className="absolute bottom-0 right-0 h-6 w-6 border-b-2 border-r-2 border-white/60" />
              </div>

              {/* Top Overlay Row */}
              <div className="absolute top-7 left-7 right-7 flex items-center justify-between sm:top-12 sm:left-12 sm:right-12">
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                  <span className="animate-rec-blink h-2 w-2 rounded-full bg-[#f90313]" />
                  <span>SELECTED REEL</span>
                </div>
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-[#d9d9d9]">
                  <span>{current.duration}</span>
                  <span className="text-[#838383]">/</span>
                  <span className="hidden sm:inline">{current.category}</span>
                </div>
              </div>

              {/* Bottom Overlay Content + Slider Controls */}
              <div className="absolute bottom-7 left-7 right-7 flex flex-col justify-between gap-6 sm:bottom-12 sm:left-12 sm:right-12 lg:flex-row lg:items-end">
                <div className="max-w-xl">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#f90313]">
                    0{slideIdx + 1} / 0{slides.length} — {current.resolution}
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold uppercase tracking-[-0.02em] text-white sm:text-3xl">
                    {current.category}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(current)}
                    className="roll-btn border border-white bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#040404] transition-colors hover:border-[#f90313] hover:bg-[#f90313] hover:text-white"
                  >
                    <span className="roll-text">
                      <span className="inline-flex items-center gap-1.5">
                        <Maximize2 className="h-3.5 w-3.5" />
                        Watch Full
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Maximize2 className="h-3.5 w-3.5" />
                        Watch Full
                      </span>
                    </span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Previous featured film"
                      className="inline-flex h-11 w-11 items-center justify-center border border-white/30 bg-[#040404]/70 text-white transition-colors hover:border-white hover:bg-white hover:text-[#040404]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next featured film"
                      className="inline-flex h-11 w-11 items-center justify-center border border-white/30 bg-[#040404]/70 text-white transition-colors hover:border-white hover:bg-white hover:text-[#040404]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
