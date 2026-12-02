"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { SCOPE_OF_WORK, VIDEO_WORKS, VideoWork } from "@/data/portfolio";
import { LoopingVideo } from "./LoopingVideo";

interface ScopeAndStorySectionProps {
  onOpenLightbox: (work: VideoWork) => void;
}

export function ScopeAndStorySection({ onOpenLightbox }: ScopeAndStorySectionProps) {
  const [openId, setOpenId] = useState<string>(SCOPE_OF_WORK[0].id);

  // Featured horizontal + top vertical clips for the viewfinder slider
  const slides = VIDEO_WORKS.slice(0, 5);
  const [slideIdx, setSlideIdx] = useState(0);
  const current = slides[slideIdx];

  const prevSlide = () =>
    setSlideIdx((i) => (i - 1 + slides.length) % slides.length);
  const nextSlide = () => setSlideIdx((i) => (i + 1) % slides.length);

  return (
    <>
      {/* Clipzo: THE SCOPE OF WORK Accordion */}
      <section
        id="scope"
        className="scroll-mt-20 border-t border-[#2f2f2f] bg-[#0e0e0e] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Heading */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#838383]">
                [ Capabilities ]
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.94] tracking-[-0.04em] text-white sm:text-6xl">
                THE SCOPE
                <br />
                OF WORK
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#a8a8a8] sm:text-base">
                Every edit is built through clarity, timing, and cinematic
                intention — bringing strategy and craft together at every stage
                of post-production.
              </p>
            </div>

            {/* Right Accordion List */}
            <div className="border-t border-[#2f2f2f] lg:col-span-7">
              {SCOPE_OF_WORK.map((item, idx) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="border-b border-[#2f2f2f]">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? "" : item.id)}
                      className="flex w-full items-center justify-between gap-4 py-6 text-left transition-colors hover:text-[#f90313]"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="text-xs font-medium text-[#838383]">
                          0{idx + 1}
                        </span>
                        <span className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                          {item.title}
                        </span>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#2f2f2f] text-white">
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28 }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pl-8 text-sm leading-relaxed text-[#a8a8a8] sm:text-base">
                            {item.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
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

              {/* 4 Corner Viewfinder Brackets (Exact Clipzo signature) */}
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
                  <span>CAPTURE YOUR STORY</span>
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
