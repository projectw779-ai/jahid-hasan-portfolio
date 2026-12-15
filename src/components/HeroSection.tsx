import { ArrowDownRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const OVERVIEW_CARDS = [
  {
    title: 'ABOUT ME',
    subtitle: 'Personal Background & Academic Profile',
    href: '#about',
    image: './assets/aistudio/j3_ad1adf6a.jpeg',
    alt: 'Md. Zahid Hasan inside the circular law library',
  },
  {
    title: 'ACADEMIC JOURNEY',
    subtitle: 'Education, Learning & Interests',
    href: '#journey',
    image: './assets/aistudio/gp1_5b25d0fa.jpeg',
    alt: 'Md. Zahid Hasan with Department of Law classmates and faculty',
  },
  {
    title: 'DREAMS',
    subtitle: 'Legal Aspirations & Core Values',
    href: '#dreams',
    image: './assets/aistudio/j2_c3a61a15.jpeg',
    alt: 'Formal portrait of Md. Zahid Hasan in law attire',
  },
];

export function HeroSection() {
  return (
    <section id="home" className="bg-white">
      {/* Deep Navy Hero Banner inspired by the reference site's top banner */}
      <div className="relative bg-[#0F294A] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#091B33] via-[#0F294A] to-[#163A66]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px bg-[#B68D40]/40"
        />

        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Primary Identity & Typography */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium tracking-wide text-[#CFA959]">
                <span>{PERSONAL_INFO.university}</span>
                <span aria-hidden="true">·</span>
                <span>{PERSONAL_INFO.department}</span>
                <span aria-hidden="true">·</span>
                <span>{PERSONAL_INFO.semester}</span>
              </div>

              <div className="space-y-3">
                <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.12] tracking-tight text-white text-balance">
                  {PERSONAL_INFO.fullName}
                </h1>
                <p className="font-serif-display italic text-xl sm:text-2xl text-[#E5C98B] underline decoration-[#B68D40]/70 underline-offset-8">
                  {PERSONAL_INFO.identity}
                </p>
              </div>

              <p className="text-base sm:text-lg text-slate-200/95 leading-relaxed max-w-2xl">
                Bachelor of Laws (LL.B.) undergraduate from {PERSONAL_INFO.homeDistrict},
                dedicated to legal research, constitutional awareness, and building a
                principled career in service of justice and society.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#about"
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[#091B33] bg-[#CFA959] hover:bg-[#dfb969] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Read My Story
                </a>
                <a
                  href="#gallery"
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white border border-white/30 hover:border-white/70 hover:bg-white/5 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CFA959]"
                >
                  Explore Photo Gallery
                </a>
              </div>
            </div>

            {/* Right Column: Hero Portrait in Original 3:4 Proportions */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <figure className="w-full max-w-[340px] sm:max-w-[360px] bg-[#091B33] p-2.5 rounded-lg border border-[#B68D40]/40 shadow-xl">
                <div className="aspect-[3/4] w-full overflow-hidden rounded-sm bg-slate-900">
                  <img
                    src="./assets/aistudio/j1_2169964e.jpeg"
                    alt="Md. Zahid Hasan standing on the steps of Jatiya Sangsad Bhaban in formal suit"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="pt-2.5 pb-1 px-1 text-xs text-slate-300 flex items-center justify-between gap-2">
                  <span>Jatiya Sangsad Bhaban Visit</span>
                  <span className="text-[#CFA959]">LL.B. · DIU</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>

      {/* Homepage 3-Column Feature Showcase (mirroring the reference Google Site's 3-column grid) */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16 border-b border-slate-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {OVERVIEW_CARDS.map((card) => (
            <a
              key={card.title}
              href={card.href}
              className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F294A]"
            >
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-sans text-base font-bold tracking-wide text-[#0F294A] underline decoration-[#B68D40] decoration-2 underline-offset-6 group-hover:text-[#1E4D85] transition-colors">
                  {card.title}
                </h2>
                <ArrowDownRight className="w-4 h-4 text-[#B68D40] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </div>

              <div className="h-72 sm:h-80 w-full overflow-hidden rounded-md border border-slate-200 bg-slate-50 p-2 flex items-center justify-center">
                <img
                  src={card.image}
                  alt={card.alt}
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-full w-auto h-auto object-contain rounded-xs transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <p className="mt-2.5 text-sm text-slate-600">{card.subtitle}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
