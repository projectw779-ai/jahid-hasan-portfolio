import {
  BookOpen,
  Cpu,
  GraduationCap,
  Laptop,
  MessageSquare,
  PenTool,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import {
  ACADEMIC_JOURNEY_NOTE,
  EDUCATION_TIMELINE,
  INTERESTS,
  LEARNING_EXPERIENCES,
  type InterestItem,
} from '../data/portfolioData';

const ICON_MAP: Record<InterestItem['iconName'], typeof Scale> = {
  Scale,
  BookOpen,
  Cpu,
  Laptop,
  MessageSquare,
  PenTool,
  ShieldCheck,
};

export function EducationJourneySection() {
  return (
    <>
      {/* Education Timeline Section */}
      <section id="education" className="bg-slate-50 py-16 sm:py-20 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="mb-10 sm:mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B68D40] mb-2">
              Academic Credentials
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#0F294A] tracking-tight">
              Education
            </h2>
            <div className="mt-3 w-16 h-0.5 bg-[#B68D40]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Timeline Cards */}
            <div className="lg:col-span-8 space-y-5">
              {EDUCATION_TIMELINE.map((entry, idx) => (
                <article
                  key={entry.id}
                  className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7 transition-colors hover:border-[#B68D40]/60"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                    <span className="font-semibold uppercase tracking-wider text-[#B68D40]">
                      0{idx + 1}. {entry.level}
                    </span>
                    <span className="font-medium text-[#0F294A]">
                      {entry.status} · {entry.location}
                    </span>
                  </div>

                  <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#0F294A]">
                    {entry.degree}
                  </h3>
                  <p className="mt-1 text-base font-medium text-slate-700">{entry.institution}</p>
                  <p className="mt-2 text-sm text-slate-600 tabular-nums">{entry.details}</p>
                </article>
              ))}
            </div>

            {/* Academic Journey Reflection Box */}
            <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-lg p-6 sm:p-7 space-y-4">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#0F294A]/5 text-[#0F294A]">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="font-serif-display text-xl font-bold text-[#0F294A]">
                From Science to Law
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                {ACADEMIC_JOURNEY_NOTE}
              </p>
              <div className="pt-4 border-t border-slate-200 text-xs text-slate-500 space-y-1.5">
                <p>Current Focus · Legal System of Bangladesh</p>
                <p>Academic Standing · 5th Semester LL.B.</p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Academic Journey & Learning Experiences + Interests */}
      <section id="journey" className="bg-white py-16 sm:py-20 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
          {/* Learning Experiences */}
          <div>
            <div className="mb-10 sm:mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B68D40] mb-2">
                Learning &amp; Academic Exposure
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#0F294A] tracking-tight">
                Academic Journey
              </h2>
              <div className="mt-3 w-16 h-0.5 bg-[#B68D40]" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {LEARNING_EXPERIENCES.map((item, idx) => (
                  <div
                    key={item.title}
                    className="border border-slate-200 rounded-lg p-5 sm:p-6 bg-white flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#B68D40] mb-1.5 tabular-nums">
                        0{idx + 1} · {item.subtitle}
                      </p>
                      <h3 className="text-base font-bold text-[#0F294A] mb-2 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Featured Academic Visit Panorama */}
              <figure className="lg:col-span-5 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <div
                  className="w-full overflow-hidden rounded-sm bg-slate-100"
                  style={{ aspectRatio: '1600 / 740' }}
                >
                  <img
                    src="./assets/aistudio/gp_3_5a8a6663.jpeg"
                    alt="Department of Law students during the Inside Parliament Academic Industry Visit"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="pt-3 pb-1 px-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <strong className="font-semibold text-[#0F294A]">
                    Inside Parliament: Exploring the Law Making Process
                  </strong>{' '}
                  — Academic visit with the Department of Law, Daffodil International University.
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Interests Subsection */}
          <div id="interests" className="pt-12 border-t border-slate-200">
            <div className="mb-8 sm:mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B68D40] mb-2">
                Personal &amp; Intellectual Pursuits
              </p>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#0F294A] tracking-tight">
                My Interests
              </h2>
              <div className="mt-3 w-14 h-0.5 bg-[#B68D40]" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {INTERESTS.map((interest) => {
                const Icon = ICON_MAP[interest.iconName];
                return (
                  <div
                    key={interest.title}
                    className="border border-slate-200 rounded-lg p-5 bg-slate-50/60 hover:bg-white hover:border-[#B68D40]/60 transition-colors"
                  >
                    <div className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#0F294A] text-[#CFA959] mb-3.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-bold text-[#0F294A] mb-1.5">{interest.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {interest.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
