export type VideoAspect = "vertical" | "horizontal";

const VIDEO_BASE = (
  process.env.NEXT_PUBLIC_VIDEO_BASE_URL || "/videos"
).replace(/\/$/, "");

const videoUrl = (filename: string) =>
  `${VIDEO_BASE}/${encodeURIComponent(filename)}`;

export interface VideoWork {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: string;
  aspect: VideoAspect;
  src: string;
  duration: string;
  resolution: string;
  year: string;
  featured?: boolean;
}

export const PROFILE = {
  name: "Nahin",
  handle: "yournahin",
  role: "Video Editor & Visual Storyteller",
  tagline:
    "Strong visuals begin with strong intent. Crafting high-retention short-form reels, AI visual narratives, and cinematic widescreen edits.",
  socials: {
    x: {
      label: "X / Twitter",
      handle: "@yournahin",
      url: "https://x.com/yournahin",
    },
    telegram: {
      label: "Telegram",
      handle: "@yournahin",
      url: "https://t.me/yournahin",
    },
    discord: {
      label: "Discord",
      handle: "yournahin",
    },
    email: {
      label: "Email",
      address: "superfast.nahin@gmail.com",
      url: "mailto:superfast.nahin@gmail.com",
    },
  },
};

export const HERO_SHOWREEL: VideoWork = {
  id: "project-34",
  code: "01",
  title: "Project 34 — Main Reel",
  subtitle:
    "Flagship widescreen visual study combining sharp narrative pacing, sound design, and cinematic flow.",
  category: "Widescreen Film",
  aspect: "horizontal",
  src: videoUrl("Video Project 34.mp4"),
  duration: "00:55",
  resolution: "1920×1080",
  year: "2026",
  featured: true,
};

export const VIDEO_WORKS: VideoWork[] = [
  HERO_SHOWREEL,
  {
    id: "vivix-wide-01",
    code: "02",
    title: "Vivix Widescreen I",
    subtitle:
      "2K widescreen visual piece exploring atmospheric framing, motion clarity, and controlled rhythm.",
    category: "2K Widescreen",
    aspect: "horizontal",
    src: videoUrl("vivix-video-20261201193902.mp4"),
    duration: "00:15",
    resolution: "2560×1440",
    year: "2026",
  },
  {
    id: "vivix-wide-02",
    code: "03",
    title: "Vivix Widescreen II",
    subtitle:
      "High-resolution cinematic visual showcase with deliberate lighting, momentum, and clean finishing.",
    category: "2K Widescreen",
    aspect: "horizontal",
    src: videoUrl("vivix-video-20261201195705.mp4"),
    duration: "00:15",
    resolution: "2560×1440",
    year: "2026",
  },
  {
    id: "vivix-wide-03",
    code: "04",
    title: "Vivix Widescreen III",
    subtitle:
      "Latest 2K widescreen cut combining crisp framing, kinetic motion, and atmospheric visual polish.",
    category: "2K Widescreen",
    aspect: "horizontal",
    src: videoUrl("vivix-video-20261202210151.mp4"),
    duration: "00:15",
    resolution: "2560×1440",
    year: "2026",
  },
  {
    id: "vivix-vertical",
    code: "05",
    title: "Vivix Vertical Cut",
    subtitle:
      "Razor-sharp 2K vertical reel engineered for instant hook and high watch-through retention.",
    category: "Short-Form 9:16",
    aspect: "vertical",
    src: videoUrl("vivix-video-20261201194958.mp4"),
    duration: "00:15",
    resolution: "1440×2560",
    year: "2026",
  },
  {
    id: "dog-cat-laughing",
    code: "06",
    title: "Laughing Duo",
    subtitle:
      "Comedic viral short-form narrative with punchy timing and crisp 1080p visual delivery.",
    category: "Short-Form 9:16",
    aspect: "vertical",
    src: videoUrl("Dog_and_cat_laughing_c136f4b8_1080p.mp4"),
    duration: "00:14",
    resolution: "1080×1920",
    year: "2026",
  },
  {
    id: "penguin-seal-tablet",
    code: "07",
    title: "Antarctic Tablet Heist",
    subtitle:
      "Playful AI-driven short story built for instant engagement and effortless shareability.",
    category: "Short-Form 9:16",
    aspect: "vertical",
    src: videoUrl("Penguin_and_seal_stealing_tablet_f1166896_1080p.mp4"),
    duration: "00:10",
    resolution: "1080×1920",
    year: "2026",
  },
  {
    id: "dirt-bike-crash",
    code: "08",
    title: "Dirt Bike Wipeout",
    subtitle:
      "High-energy action sequence with kinetic pacing and crisp impact sound cues.",
    category: "Short-Form 9:16",
    aspect: "vertical",
    src: videoUrl("Man_riding_dirt_bike_crashes_cd62202b.mp4"),
    duration: "00:15",
    resolution: "720×1280",
    year: "2026",
  },
  {
    id: "monster-truck-tire",
    code: "09",
    title: "Monster Tire Pressure",
    subtitle:
      "Escalating tension and comedic payoff crafted specifically for Reels, Shorts & TikTok.",
    category: "Short-Form 9:16",
    aspect: "vertical",
    src: videoUrl("Man_inflating_monster_truck_tire_40810be9.mp4"),
    duration: "00:15",
    resolution: "720×1280",
    year: "2026",
  },
  {
    id: "jeep-fuel-heist",
    code: "10",
    title: "Jeep Fuel Heist",
    subtitle:
      "Unexpected twist narrative designed to hold viewer curiosity through the final frame.",
    category: "Short-Form 9:16",
    aspect: "vertical",
    src: videoUrl("Man_steals_fuel_from_jeep_0d6fed4d.mp4"),
    duration: "00:15",
    resolution: "720×1280",
    year: "2026",
  },
];

export const SCOPE_OF_WORK = [
  {
    id: "short-form",
    title: "Short-Form & Viral Reels",
    description:
      "High-retention 9:16 edits for Reels, YouTube Shorts, and TikTok. Built with immediate 3-second visual hooks, tight comedic or cinematic pacing, and clean sound design that keeps viewers watching to the end.",
  },
  {
    id: "ai-storytelling",
    title: "AI Visual Storytelling",
    description:
      "Concept-to-final-cut AI-assisted narratives and surreal comedic clips designed to stand out in crowded feeds, combining cohesive visual direction with sharp post-production polish.",
  },
  {
    id: "widescreen",
    title: "Widescreen & Brand Films",
    description:
      "Deliberate, cinematic 16:9 productions mastered up to 2K resolution. Structured storytelling, fluid transitions, and atmospheric pacing tailored for creators, launches, and flagship showcases.",
  },
  {
    id: "post-production",
    title: "Post-Production & Sound Design",
    description:
      "This is where the story is shaped. Pacing, narrative structure, colour polish, and layered SFX & audio mixing that elevate raw footage into finished visual pieces.",
  },
];

export const FRAME_PHILOSOPHY = [
  {
    code: "[ 001 ]",
    tag: "Comp",
    title: "Motion & Pacing",
    description:
      "Every cut and camera movement is timed with intention to guide attention and maintain effortless cinematic flow.",
  },
  {
    code: "[ 002 ]",
    tag: "Raw",
    title: "Scroll-Stopping Hooks",
    description:
      "Real energy, crisp visual storytelling, and unmistakable hooks that earn attention in the very first second.",
  },
  {
    code: "[ 003 ]",
    tag: "Space",
    title: "Sound & Atmosphere",
    description:
      "Layered SFX, rhythm, and clean audio dynamics amplify emotion and immerse viewers completely inside the frame.",
  },
];
