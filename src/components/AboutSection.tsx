import { ABOUT_PARAGRAPHS, PERSONAL_INFO } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-16 sm:py-20 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Title Band */}
        <div className="mb-10 sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B68D40] mb-2">
            Personal Profile
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#0F294A] tracking-tight">
            About Me
          </h2>
          <div className="mt-3 w-16 h-0.5 bg-[#B68D40]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Portrait Column — Original 9:16 proportion preserved cleanly */}
          <div className="lg:col-span-5">
            <figure className="max-w-sm mx-auto lg:mx-0 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
              <div className="aspect-[9/14] w-full overflow-hidden rounded-sm bg-slate-100">
                <img
                  src="./assets/aistudio/j3_ad1adf6a.jpeg"
                  alt="Md. Zahid Hasan standing inside the circular library"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="pt-3 pb-1 px-1 text-xs text-slate-600 leading-relaxed">
                Md. Zahid Hasan · {PERSONAL_INFO.degree}, {PERSONAL_INFO.semester}
              </figcaption>
            </figure>
          </div>

          {/* Narrative Introduction Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-slate-700 text-base sm:text-[16.5px] leading-[1.75]">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'font-serif-display text-xl font-semibold text-[#0F294A]'
                      : undefined
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Clean Hairline Profile Summary Table (No pills, no student ID) */}
            <div className="pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Full Name
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#0F294A]">
                  {PERSONAL_INFO.fullName}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Home District
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#0F294A]">
                  {PERSONAL_INFO.homeDistrict}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  University
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#0F294A]">
                  {PERSONAL_INFO.university}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Program &amp; Semester
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#0F294A]">
                  {PERSONAL_INFO.degree} · {PERSONAL_INFO.semester}
                </dd>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
