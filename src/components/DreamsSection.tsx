import { DREAMS_PARAGRAPHS } from '../data/portfolioData';

const CORE_VALUES = [
  'Discipline',
  'Integrity',
  'Continuous Learning',
  'Hard Work',
];

export function DreamsSection() {
  return (
    <section id="dreams" className="bg-[#0F294A] text-white py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-10 sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#CFA959] mb-2">
            Vision &amp; Future Goals
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Dreams &amp; Aspirations
          </h2>
          <div className="mt-3 w-16 h-0.5 bg-[#CFA959]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Dreams Content */}
          <div className="lg:col-span-7 space-y-6">
            <blockquote className="font-serif-display italic text-2xl sm:text-[1.75rem] leading-snug text-[#F7F1E3]">
              “I aim to serve justice with honesty, knowledge, and unwavering responsibility.”
            </blockquote>

            <div className="space-y-4 text-slate-200 text-base sm:text-[16.5px] leading-[1.75]">
              {DREAMS_PARAGRAPHS.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-white/15">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#CFA959] mb-3">
                Guiding Principles
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {CORE_VALUES.map((value, idx) => (
                  <div
                    key={value}
                    className="border border-white/15 bg-[#091B33]/60 rounded-md px-4 py-3"
                  >
                    <span className="block text-[11px] text-[#CFA959] tabular-nums mb-0.5">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-semibold text-white">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Portrait Visual */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <figure className="w-full max-w-[340px] bg-[#091B33] p-2.5 rounded-lg border border-[#B68D40]/40">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-sm bg-slate-900">
                <img
                  src="./assets/aistudio/j2_c3a61a15.jpeg"
                  alt="Md. Zahid Hasan wearing formal blazer and tie"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="pt-2.5 pb-1 px-1 text-xs text-slate-300">
                Inspired by my father’s dedication to the legal profession.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
