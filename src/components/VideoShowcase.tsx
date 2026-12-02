"use client";

import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { VideoWork } from "@/data/portfolio";
import { LoopingVideo } from "./LoopingVideo";

type FilterTab = "all" | "horizontal" | "vertical";

interface VideoShowcaseProps {
  works: VideoWork[];
  onOpenLightbox: (work: VideoWork) => void;
}

function ClipzoWorkCard({
  work,
  onSelect,
}: {
  work: VideoWork;
  onSelect: (work: VideoWork) => void;
}) {
  const isVertical = work.aspect === "vertical";

  return (
    <article
      onClick={() => onSelect(work)}
      className="group cursor-pointer border border-[#2f2f2f] bg-[#0e0e0e] transition-colors duration-300 hover:border-white/50"
    >
      {/* Continuous Auto-Looping Video Frame */}
      <div
        className={`relative w-full overflow-hidden bg-[#040404] ${
          isVertical ? "aspect-[9/16]" : "aspect-video"
        }`}
      >
        <LoopingVideo
          src={work.src}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        {/* Subtle scrim */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040404]/70 via-transparent to-[#040404]/25" />

        {/* Viewfinder corner ticks on hover */}
        <span className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-white/0 transition-all duration-300 group-hover:border-white/80" />
        <span className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-white/0 transition-all duration-300 group-hover:border-white/80" />
        <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-white/0 transition-all duration-300 group-hover:border-white/80" />
        <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-white/0 transition-all duration-300 group-hover:border-white/80" />

        {/* Top HUD */}
        <div className="pointer-events-none absolute top-3.5 left-4 right-4 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.14em] text-[#d9d9d9]">
          <span className="inline-flex items-center gap-1.5 bg-[#040404]/75 px-2 py-1">
            <span className="animate-rec-blink h-1.5 w-1.5 rounded-full bg-[#f90313]" />
            {work.resolution}
          </span>
          <span className="bg-[#040404]/75 px-2 py-1">{work.duration}</span>
        </div>

        {/* Subtle Hover Expand Icon */}
        <div className="pointer-events-none absolute right-4 bottom-4 flex h-9 w-9 items-center justify-center border border-white/25 bg-[#040404]/70 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <Maximize2 className="h-3.5 w-3.5" />
        </div>
      </div>
    </article>
  );
}

export function VideoShowcase({ works, onOpenLightbox }: VideoShowcaseProps) {
  const [filter, setFilter] = useState<FilterTab>("all");

  const widescreen = works.filter((w) => w.aspect === "horizontal");
  const vertical = works.filter((w) => w.aspect === "vertical");

  return (
    <section
      id="work"
      className="scroll-mt-20 border-t border-[#2f2f2f] bg-[#040404] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#2f2f2f] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#838383]">
              [ Selected Projects — {works.length} Videos ]
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.95] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
              FEATURED WORK
            </h2>
          </div>

          {/* Sharp Architectural Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: `All (${works.length})` },
                { id: "horizontal", label: `Widescreen 16:9 (${widescreen.length})` },
                { id: "vertical", label: `Short-Form 9:16 (${vertical.length})` },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`border px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                    active
                      ? "border-white bg-white text-[#040404]"
                      : "border-[#2f2f2f] bg-[#0e0e0e] text-[#a8a8a8] hover:border-white/50 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Widescreen 16:9 Films (2-column cinema grid for 4 widescreen films) */}
        {(filter === "all" || filter === "horizontal") && (
          <div className="mt-12">
            <div className="mb-5 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#838383]">
              <span>Widescreen &amp; 2K Films (16:9)</span>
              <span>{String(widescreen.length).padStart(2, "0")}</span>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {widescreen.map((work) => (
                <ClipzoWorkCard
                  key={work.id}
                  work={work}
                  onSelect={onOpenLightbox}
                />
              ))}
            </div>
          </div>
        )}

        {/* Short-Form 9:16 Reels */}
        {(filter === "all" || filter === "vertical") && (
          <div className={filter === "all" ? "mt-16" : "mt-12"}>
            <div className="mb-5 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#838383]">
              <span>Short-Form Reels (9:16)</span>
              <span>{String(vertical.length).padStart(2, "0")}</span>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {vertical.map((work) => (
                <ClipzoWorkCard
                  key={work.id}
                  work={work}
                  onSelect={onOpenLightbox}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
