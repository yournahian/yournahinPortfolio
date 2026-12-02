"use client";

import { useEffect, useRef, useState } from "react";

interface LoopingVideoProps {
  src: string;
  className?: string;
}

/**
 * Viewport-aware continuously looping video.
 * Only attaches the stream while near/inside the viewport so Chrome's
 * 6-connection HTTP/1.1 limit on localhost never stalls lower videos.
 */
export function LoopingVideo({ src, className = "" }: LoopingVideoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = entries.some((e) => e.isIntersecting);
        setActive(isVisible);
      },
      { rootMargin: "250px 0px", threshold: 0.01 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    if (active) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [active, src]);

  return (
    <div ref={containerRef} className="h-full w-full bg-[#0a0a0a]">
      {active && (
        <video
          ref={videoRef}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={(e) => {
            e.currentTarget.play().catch(() => {});
          }}
          className={className}
        />
      )}
    </div>
  );
}
