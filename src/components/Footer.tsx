import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[#2f2f2f] bg-[#040404] py-12">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 pb-8 md:flex-row md:items-center">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 font-display text-lg font-bold uppercase tracking-[0.14em] text-white">
              <span className="h-2 w-2 rounded-full bg-[#f90313]" />
              <span>{PROFILE.name}</span>
            </div>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#838383]">
              AI Video Creator &amp; Filmmaker. One person, script to final cut.
            </p>
          </div>

          {/* Page Navigation */}
          <nav className="flex flex-wrap items-center gap-6 text-xs font-medium uppercase tracking-[0.14em] text-[#a8a8a8]">
            <a href="#top" className="transition-colors hover:text-white">
              Home
            </a>
            <a href="#about" className="transition-colors hover:text-white">
              About
            </a>
            <a href="#work" className="transition-colors hover:text-white">
              Work
            </a>
            <a href="#scope" className="transition-colors hover:text-white">
              Services
            </a>
            <a href="#contact" className="transition-colors hover:text-white">
              Contact
            </a>
          </nav>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#2f2f2f] pt-6 text-xs text-[#838383] sm:flex-row">
          <p>©{new Date().getFullYear()} {PROFILE.name}, All Rights Reserved.</p>
          <p className="uppercase tracking-[0.16em]">AI Filmmaker Portfolio</p>
        </div>
      </div>
    </footer>
  );
}
