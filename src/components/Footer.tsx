import { PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="bg-[#0F294A] text-white border-t border-[#B68D40]/30">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/15">
          <div className="text-center md:text-left">
            <p className="font-serif-display text-xl font-bold text-white">
              {PERSONAL_INFO.fullName}
            </p>
            <p className="mt-1 text-sm text-slate-300">
              {PERSONAL_INFO.identity} · {PERSONAL_INFO.department}, {PERSONAL_INFO.university}
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-200"
          >
            <a href="#home" className="hover:text-[#CFA959] transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-[#CFA959] transition-colors">
              About Me
            </a>
            <a href="#education" className="hover:text-[#CFA959] transition-colors">
              Education
            </a>
            <a href="#journey" className="hover:text-[#CFA959] transition-colors">
              Academic Journey
            </a>
            <a href="#dreams" className="hover:text-[#CFA959] transition-colors">
              Dreams
            </a>
            <a href="#gallery" className="hover:text-[#CFA959] transition-colors">
              Gallery
            </a>
            <a href="#contact" className="hover:text-[#CFA959] transition-colors">
              Contact
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-300">
          <p>
            © {new Date().getFullYear()} {PERSONAL_INFO.fullName}. All rights reserved.
          </p>
          <p>
            Home District: {PERSONAL_INFO.homeDistrict} · {PERSONAL_INFO.campusLocation}
          </p>
        </div>
      </div>
    </footer>
  );
}
