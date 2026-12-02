import fs from "fs";
import path from "path";
import { VIDEO_WORKS, VideoWork } from "@/data/portfolio";

const VIDEO_EXTS = new Set([".mp4", ".webm", ".mov"]);

function formatTitleFromFilename(filename: string): string {
  const base = filename.replace(/\.[^.]+$/, "");
  return base
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

/**
 * Returns all curated works from portfolio.ts plus any new video files
 * dropped into public/videos/ automatically.
 */
export function getAllVideoWorks(): VideoWork[] {
  if (process.env.NEXT_PUBLIC_VIDEO_BASE_URL) {
    return VIDEO_WORKS;
  }

  const videosDir = path.join(process.cwd(), "public", "videos");
  if (!fs.existsSync(videosDir)) {
    return VIDEO_WORKS;
  }

  const knownSrcs = new Set(
    VIDEO_WORKS.map((w) => decodeURIComponent(w.src).toLowerCase())
  );

  const files = fs
    .readdirSync(videosDir)
    .filter((file) => VIDEO_EXTS.has(path.extname(file).toLowerCase()));

  const discovered: VideoWork[] = [];
  let nextIndex = VIDEO_WORKS.length + 1;

  for (const file of files) {
    const publicPath = `/videos/${file}`;
    if (knownSrcs.has(publicPath.toLowerCase())) continue;

    const code = String(nextIndex).padStart(2, "0");
    nextIndex += 1;

    discovered.push({
      id: `auto-${file.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      code,
      title: formatTitleFromFilename(file),
      subtitle: "Newly added video showcase.",
      category: "New Release",
      aspect: "horizontal",
      src: `/videos/${encodeURIComponent(file)}`,
      duration: "LOOP",
      resolution: "HD",
      year: String(new Date().getFullYear()),
    });
  }

  return [...VIDEO_WORKS, ...discovered];
}
