"use client";

import { useState } from "react";
import { Navbar } from "./Navbar";
import { HeroShowreel } from "./HeroShowreel";
import { IntroStackSection } from "./IntroStackSection";
import { AboutCaptureSection } from "./AboutCaptureSection";
import { VideoShowcase } from "./VideoShowcase";
import { ScopeAndStorySection } from "./ScopeAndStorySection";
import { PhilosophyAndCta } from "./PhilosophyAndCta";
import { Footer } from "./Footer";
import { VideoLightbox } from "./VideoLightbox";
import { VideoWork } from "@/data/portfolio";

interface PortfolioClientProps {
  works: VideoWork[];
}

export function PortfolioClient({ works }: PortfolioClientProps) {
  const [activeWork, setActiveWork] = useState<VideoWork | null>(null);

  return (
    <div className="min-h-screen bg-[#040404] text-white">
      <Navbar />
      <main>
        <HeroShowreel onOpenLightbox={setActiveWork} />
        <IntroStackSection />
        <AboutCaptureSection onOpenLightbox={setActiveWork} />
        <VideoShowcase works={works} onOpenLightbox={setActiveWork} />
        <ScopeAndStorySection onOpenLightbox={setActiveWork} />
        <PhilosophyAndCta />
      </main>
      <Footer />

      <VideoLightbox
        work={activeWork}
        allWorks={works}
        onClose={() => setActiveWork(null)}
        onSelect={setActiveWork}
      />
    </div>
  );
}
