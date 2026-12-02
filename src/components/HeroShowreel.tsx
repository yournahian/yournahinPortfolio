"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Maximize2 } from "lucide-react";
import { HERO_SHOWREEL, PROFILE, VideoWork } from "@/data/portfolio";

interface HeroShowreelProps {
  onOpenLightbox: (work: VideoWork) => void;
}

export function HeroShowreel({ onOpenLightbox }: HeroShowreelProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        setInView(visible);
      },
      { rootMargin: "100px 0px", threshold: 0.01 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#040404] pt-24 pb-8"
    >
      {/* Full-bleed looping background showreel */}
      <div className="absolute inset-0 z-0">
        {inView && (
          <video
            ref={videoRef}
            src={HERO_SHOWREEL.src}
            autoPlay
            muted={isMuted}
            loop
            playsInline
            preload="auto"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="h-full w-full object-cover opacity-55"
          />
        )}
        {/* Clipzo dark cinema scrim */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#040404]/80 via-[#040404]/45 to-[#040404]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(4,4,4,0.85)_100%)]" />
      </div>

      {/* Camera Viewfinder Corner Brackets */}
      <div className="pointer-events-none absolute inset-6 top-24 z-10 hidden sm:block lg:inset-10 lg:top-24">
        <span className="absolute top-0 left-0 h-5 w-5 border-t border-l border-white/35" />
        <span className="absolute top-0 right-0 h-5 w-5 border-t border-r border-white/35" />
        <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-white/35" />
        <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-white/35" />
      </div>

      {/* Top Spacer / Camera Status */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] items-center justify-between px-5 pt-4 sm:px-8 lg:px-12">
        <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#d9d9d9]">
          <span className="animate-rec-blink h-2 w-2 rounded-full bg-[#f90313]" />
          <span>REC</span>
          <span className="text-[#838383]">/</span>
          <span className="text-[#a8a8a8]">{HERO_SHOWREEL.resolution}</span>
        </div>
        <div className="hidden items-center gap-4 text-[11px] uppercase tracking-[0.18em] text-[#a8a8a8] sm:flex">
          <span>A 185</span>
          <span>C 105</span>
          <span>24 FPS</span>
        </div>
      </div>

      {/* Center Hero Title + Clipzo Flanking Side Callouts */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Callout (Clipzo: Global Production / Remote & on-location) */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="hidden lg:col-span-2 lg:block"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Visual Production
            </p>
            <p className="mt-1 text-xs text-[#a8a8a8]">
              Short-form &amp; Widescreen
            </p>
          </motion.div>

          {/* Center Massive Display Title */}
          <div className="text-center lg:col-span-8">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl font-bold uppercase leading-[0.92] tracking-[-0.04em] text-white sm:text-7xl md:text-8xl lg:text-[108px]"
            >
              CINEMATIC
              <br />
              PRODUCTION
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-[#d9d9d9] sm:text-base"
            >
              {PROFILE.tagline}
            </motion.p>

            {/* Clipzo Get Started Rolling Button */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="mt-9 flex flex-wrap items-center justify-center gap-4"
            >
              <a
                href="#work"
                className="roll-btn border border-white bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#040404] transition-colors hover:border-[#f90313] hover:bg-[#f90313] hover:text-white"
              >
                <span className="roll-text">
                  <span>Get Started</span>
                  <span>Get Started</span>
                </span>
              </a>
              <button
                type="button"
                onClick={() => {
                  if (videoRef.current) videoRef.current.pause();
                  onOpenLightbox(HERO_SHOWREEL);
                }}
                className="roll-btn border border-white/30 bg-[#040404]/60 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-[#040404]"
              >
                <span className="roll-text">
                  <span>Watch Showreel</span>
                  <span>Watch Showreel</span>
                </span>
              </button>
            </motion.div>
          </div>

          {/* Right Callout (Clipzo: Est / Based internationally) */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="hidden text-right lg:col-span-2 lg:block"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
              {PROFILE.name} Studio
            </p>
            <p className="mt-1 text-xs text-[#a8a8a8]">Available Worldwide</p>
          </motion.div>
        </div>
      </div>

      {/* Bottom Hero Controls */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-4 border-t border-[#2f2f2f]/70 px-5 pt-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-[#a8a8a8]">
          <span className="text-white">Showreel</span>
          <span className="text-[#2f2f2f]">/</span>
          <span>{HERO_SHOWREEL.duration}</span>
        </div>

        {/* Video Playback Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause background video" : "Play background video"}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#2f2f2f] bg-[#0e0e0e]/85 text-white transition-colors hover:border-white"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute background video" : "Mute background video"}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#2f2f2f] bg-[#0e0e0e]/85 text-white transition-colors hover:border-white"
          >
            {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => {
              if (videoRef.current) videoRef.current.pause();
              onOpenLightbox(HERO_SHOWREEL);
            }}
            aria-label="Open showreel fullscreen"
            className="inline-flex h-9 items-center gap-1.5 border border-[#2f2f2f] bg-[#0e0e0e]/85 px-3 text-[11px] uppercase tracking-[0.12em] text-white transition-colors hover:border-[#f90313] hover:bg-[#f90313]"
          >
            <Maximize2 className="h-3 w-3" />
            <span>Cinema</span>
          </button>
        </div>
      </div>
    </section>
  );
}
