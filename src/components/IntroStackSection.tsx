"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

const CAPABILITIES = [
  {
    title: "Editing",
    description:
      "Cut, motion and color in Premiere Pro, After Effects and DaVinci Resolve.",
  },
  {
    title: "AI Filmmaking",
    description: "Scenes and characters built from a script and a prompt.",
  },
  {
    title: "Sound & Voice",
    description: "Voiceover, music and sound design that sells the shot.",
  },
  {
    title: "Brand Ads",
    description: "Product films made without a shoot day.",
  },
];

interface ToolBadge {
  name: string;
  icon: React.ReactNode;
}

const EDITING_TOOLS: ToolBadge[] = [
  {
    name: "Premiere Pro",
    icon: (
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-[10px] font-extrabold tracking-tight text-[#040404]">
        Pr
      </span>
    ),
  },
  {
    name: "After Effects",
    icon: (
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-[10px] font-extrabold tracking-tight text-[#040404]">
        Ae
      </span>
    ),
  },
  {
    name: "DaVinci Resolve",
    icon: (
      <span className="flex h-6 w-6 items-center justify-center rounded-md border border-white/25 bg-[#16161a]">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
          <circle cx="12" cy="7.5" r="3" fill="#ffffff" />
          <circle cx="8" cy="15" r="3" fill="#d9d9d9" />
          <circle cx="16" cy="15" r="3" fill="#a8a8a8" />
        </svg>
      </span>
    ),
  },
];

const AI_TOOLS: ToolBadge[] = [
  {
    name: "Seedance",
    icon: (
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#111927]">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
          <rect x="4" y="10" width="3" height="9" rx="1" fill="#38bdf8" />
          <rect x="10.5" y="5" width="3" height="14" rx="1" fill="#6366f1" />
          <rect x="17" y="8" width="3" height="11" rx="1" fill="#34d399" />
        </svg>
      </span>
    ),
  },
  {
    name: "Dreamina",
    icon: (
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#121622]">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
          <path
            d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
            fill="#38bdf8"
          />
        </svg>
      </span>
    ),
  },
  {
    name: "ElevenLabs",
    icon: (
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-[#040404]">
        <span className="flex gap-0.5">
          <span className="h-3 w-1 rounded-xs bg-[#040404]" />
          <span className="h-3 w-1 rounded-xs bg-[#040404]" />
        </span>
      </span>
    ),
  },
  {
    name: "Cuddler AI",
    icon: (
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#facc15] text-[11px] font-bold text-[#040404]">
        C
      </span>
    ),
  },
  {
    name: "Vivix",
    icon: (
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#e9d5ff] text-[9px] font-extrabold tracking-tighter text-[#1e1b4b]">
        Vx
      </span>
    ),
  },
  {
    name: "Frameo AI",
    icon: (
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#1e1b4b] text-[#818cf8]">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
          <path d="M5 4l3 4h8l3-4v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4zm4.5 9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" />
        </svg>
      </span>
    ),
  },
  {
    name: "EnterPro AI",
    icon: (
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white">
        <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-tr from-[#f97316] via-[#ec4899] to-[#a855f7]" />
      </span>
    ),
  },
];

function ToolPill({ tool }: { tool: ToolBadge }) {
  return (
    <div className="inline-flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#141418] px-3.5 py-2 text-xs font-medium text-[#e4e4e7] transition-colors hover:border-white/25 hover:bg-[#1a1a20]">
      {tool.icon}
      <span>{tool.name}</span>
    </div>
  );
}

export function IntroStackSection() {
  return (
    <section
      id="intro"
      className="border-t border-[#2f2f2f] bg-[#040404] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Centered Bio Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-6xl">
            Hi, I&apos;m {PROFILE.name}.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#d4d4d8] sm:text-xl sm:leading-relaxed">
            I&apos;m a video editor and AI filmmaker from Bangladesh. I cut in
            Premiere Pro, After Effects and DaVinci Resolve, and build the
            shots, voices and sound with AI. Short films, brand ads and reels,
            made to be watched to the end.
          </p>
        </motion.div>

        {/* 4-Column Capabilities Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.title}
              className="border-t border-[#262626] pt-5"
            >
              <h3 className="font-display text-base font-semibold text-white">
                {cap.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#8a8a8a]">
                {cap.description}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Tools & AI Stack Rows */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.14 }}
          className="mt-14 border-t border-[#262626]"
        >
          {/* Editing Row */}
          <div className="grid grid-cols-1 items-center gap-4 border-b border-[#1c1c1c] py-6 sm:grid-cols-12">
            <div className="text-xs font-medium text-[#71717a] sm:col-span-2">
              Editing
            </div>
            <div className="flex flex-wrap items-center gap-2.5 sm:col-span-10">
              {EDITING_TOOLS.map((tool) => (
                <ToolPill key={tool.name} tool={tool} />
              ))}
            </div>
          </div>

          {/* AI Row */}
          <div className="grid grid-cols-1 items-start gap-4 py-6 sm:grid-cols-12">
            <div className="pt-2 text-xs font-medium text-[#71717a] sm:col-span-2">
              AI
            </div>
            <div className="flex flex-wrap items-center gap-2.5 sm:col-span-10">
              {AI_TOOLS.map((tool) => (
                <ToolPill key={tool.name} tool={tool} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
