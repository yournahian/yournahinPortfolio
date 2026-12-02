"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { VideoWork } from "@/data/portfolio";

interface VideoLightboxProps {
  work: VideoWork | null;
  allWorks: VideoWork[];
  onClose: () => void;
  onSelect: (work: VideoWork) => void;
}

export function VideoLightbox({
  work,
  allWorks,
  onClose,
  onSelect,
}: VideoLightboxProps) {
  useEffect(() => {
    if (!work) return;
    const currentIdx = allWorks.findIndex((item) => item.id === work.id);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && currentIdx !== -1) {
        onSelect(allWorks[(currentIdx + 1) % allWorks.length]);
      }
      if (e.key === "ArrowLeft" && currentIdx !== -1) {
        onSelect(allWorks[(currentIdx - 1 + allWorks.length) % allWorks.length]);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [work, allWorks, onClose, onSelect]);

  const currentIdx = work ? allWorks.findIndex((item) => item.id === work.id) : -1;

  const handlePrev = () => {
    if (currentIdx === -1) return;
    onSelect(allWorks[(currentIdx - 1 + allWorks.length) % allWorks.length]);
  };

  const handleNext = () => {
    if (currentIdx === -1) return;
    onSelect(allWorks[(currentIdx + 1) % allWorks.length]);
  };

  return (
    <AnimatePresence>
      {work && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#040404]/95 p-4 backdrop-blur-md sm:p-8"
        >
          {/* Prev / Next */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous video"
            className="fixed left-4 top-1/2 z-[110] hidden h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#2f2f2f] bg-[#0e0e0e] text-white transition-colors hover:border-white md:inline-flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next video"
            className="fixed right-4 top-1/2 z-[110] hidden h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#2f2f2f] bg-[#0e0e0e] text-white transition-colors hover:border-white md:inline-flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <motion.div
            key={work.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative flex max-h-[92vh] w-full flex-col border border-[#2f2f2f] bg-[#0e0e0e] ${
              work.aspect === "vertical" ? "max-w-[430px]" : "max-w-5xl"
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#2f2f2f] px-5 py-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <span className="animate-rec-blink h-2 w-2 shrink-0 rounded-full bg-[#f90313]" />
                <p className="truncate text-[11px] uppercase tracking-[0.14em] text-[#d9d9d9]">
                  {work.category} • {work.resolution} • {work.duration}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="ml-3 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#2f2f2f] text-[#d9d9d9] transition-colors hover:border-white hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Video */}
            <div className="relative flex flex-1 items-center justify-center bg-black">
              <video
                key={work.src}
                src={work.src}
                controls
                autoPlay
                loop
                playsInline
                className={`w-full bg-black object-contain ${
                  work.aspect === "vertical"
                    ? "max-h-[72vh] aspect-[9/16]"
                    : "max-h-[74vh] aspect-video"
                }`}
              />
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-4 border-t border-[#2f2f2f] px-5 py-3">
              <div className="flex shrink-0 items-center gap-2 md:hidden">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="border border-[#2f2f2f] px-2.5 py-1 text-xs text-[#d9d9d9]"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="border border-[#2f2f2f] px-2.5 py-1 text-xs text-[#d9d9d9]"
                >
                  Next
                </button>
              </div>
              <span className="ml-auto shrink-0 text-xs uppercase tracking-[0.14em] text-[#838383]">
                {String(currentIdx + 1).padStart(2, "0")} / {String(allWorks.length).padStart(2, "0")}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
