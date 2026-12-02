"use client";

import { motion } from "framer-motion";
import { VIDEO_WORKS, VideoWork } from "@/data/portfolio";
import { LoopingVideo } from "./LoopingVideo";

interface AboutCaptureSectionProps {
  onOpenLightbox: (work: VideoWork) => void;
}

export function AboutCaptureSection({ onOpenLightbox }: AboutCaptureSectionProps) {
  const inlinePreview = VIDEO_WORKS[1]; // Vivix Widescreen I (2560x1440)
  const spatialVideo = VIDEO_WORKS[2]; // Vivix Widescreen II (2560x1440)

  return (
    <>
      {/* Clipzo Signature: ABOUT [ ● REC VIDEO ] OUR CAPTURE STORY */}
      <section
        id="about"
        className="scroll-mt-20 border-t border-[#2f2f2f] bg-[#040404] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          {/* Massive Inline-Video Headline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-3 sm:gap-4"
          >
            <div className="flex flex-wrap items-center gap-4 sm:gap-7">
              <h2 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-[-0.04em] text-white sm:text-7xl lg:text-[96px]">
                ABOUT
              </h2>

              {/* Inline REC Video Frame (Clipzo Signature!) */}
              <button
                type="button"
                onClick={() => onOpenLightbox(inlinePreview)}
                className="group relative h-14 w-28 overflow-hidden border border-[#2f2f2f] bg-[#131313] sm:h-20 sm:w-44 lg:h-24 lg:w-56"
              >
                <LoopingVideo
                  src={inlinePreview.src}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-2 left-2 inline-flex items-center gap-1.5 bg-[#040404]/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                  <span className="animate-rec-blink h-1.5 w-1.5 rounded-full bg-[#f90313]" />
                  REC
                </span>
              </button>

              <span className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-[-0.04em] text-white sm:text-7xl lg:text-[96px]">
                OUR
              </span>
            </div>

            <div className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-[-0.04em] text-white sm:text-7xl lg:text-[96px]">
              CAPTURE STORY
            </div>
          </motion.div>

          {/* 2-Column Editorial Bio */}
          <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#2f2f2f] pt-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#838383]">
                [ About Nahin ]
              </span>
            </div>
            <div className="grid grid-cols-1 gap-6 text-base leading-relaxed text-[#a8a8a8] sm:text-lg md:grid-cols-2 lg:col-span-8">
              <p>
                Built around the belief that strong visuals begin with strong
                intent. Before a single cut is made, every project starts with
                understanding the hook, the audience, and the rhythm that makes
                viewers stop scrolling.
              </p>
              <p>
                From viral 9:16 short-form reels and surreal AI narratives to
                crisp 2K widescreen edits, I combine visual storytelling, pacing,
                and sound design so every video resonates long after the final
                frame.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Clipzo: SPATIAL STORYTELLING Full-Width Dark Visual Feature */}
      <section className="border-t border-[#2f2f2f] bg-[#0e0e0e] py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Video Frame */}
            <div
              onClick={() => onOpenLightbox(spatialVideo)}
              className="group relative cursor-pointer overflow-hidden border border-[#2f2f2f] bg-[#040404] lg:col-span-7"
            >
              <div className="aspect-video w-full overflow-hidden">
                <LoopingVideo
                  src={spatialVideo.src}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="absolute top-4 left-4 flex items-center gap-2 bg-[#040404]/80 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-[#d9d9d9]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f90313]" />
                {spatialVideo.resolution} • {spatialVideo.duration}
              </div>
            </div>

            {/* Right Editorial Copy */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f90313]">
                Spatial Storytelling
              </p>
              <h3 className="mt-4 font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl">
                Still moments, thoughtfully captured.
              </h3>
              <p className="mt-5 text-sm leading-relaxed text-[#a8a8a8] sm:text-base">
                Every frame is crafted with quiet intention, sharp visual
                contrast, and kinetic rhythm — creating edits that feel alive
                rather than generic.
              </p>
              <div className="mt-8">
                <a
                  href="#contact"
                  className="roll-btn border border-white bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#040404] transition-colors hover:border-[#f90313] hover:bg-[#f90313] hover:text-white"
                >
                  <span className="roll-text">
                    <span>Get Started</span>
                    <span>Get Started</span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
