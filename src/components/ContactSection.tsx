import { Building2, ExternalLink, Home, Mail, MapPin, Share2, User } from 'lucide-react';
import { CONTACT_DETAILS, PERSONAL_INFO } from '../data/portfolioData';

export function ContactSection() {
  return (
    <section id="contact" className="bg-white py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B68D40] mb-2">
            Connect &amp; Campus Location
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#0F294A] tracking-tight">
            Visit Me &amp; Contact
          </h2>
          <div className="mt-3 mx-auto w-16 h-0.5 bg-[#B68D40]" />
          <p className="mt-4 text-sm sm:text-base text-slate-600">
            Find my academic campus location at Daffodil International University or connect with
            me directly via email or Facebook below.
          </p>
        </div>

        {/* Contact & Personal Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Profile & Contact Links */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-lg p-6 sm:p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <h3 className="font-serif-display text-xl font-bold text-[#0F294A] pb-3 border-b border-slate-200">
                Personal &amp; Academic Details
              </h3>

              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <User className="w-4 h-4 text-[#B68D40] mt-0.5 shrink-0" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Name
                    </dt>
                    <dd className="font-semibold text-[#0F294A]">{PERSONAL_INFO.fullName}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Home className="w-4 h-4 text-[#B68D40] mt-0.5 shrink-0" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Home District
                    </dt>
                    <dd className="font-semibold text-[#0F294A]">{PERSONAL_INFO.homeDistrict}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building2 className="w-4 h-4 text-[#B68D40] mt-0.5 shrink-0" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      University &amp; Department
                    </dt>
                    <dd className="font-semibold text-[#0F294A]">
                      {PERSONAL_INFO.university} · Department of Law
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Direct Contact & Social Links */}
            <div className="pt-5 border-t border-slate-200 space-y-3.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B68D40]">
                Contact &amp; Social Profile
              </p>

              <div className="space-y-3 text-sm">
                <a
                  href={`mailto:${CONTACT_DETAILS.email}`}
                  className="flex items-start gap-3 p-3 bg-white border border-slate-200 hover:border-[#B68D40] rounded-md transition-colors group focus-visible:outline-2 focus-visible:outline-[#0F294A]"
                >
                  <Mail className="w-4 h-4 text-[#0F294A] mt-0.5 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold text-slate-500">
                      {CONTACT_DETAILS.emailLabel}
                    </span>
                    <span className="text-[#0F294A] font-medium group-hover:underline break-all">
                      {CONTACT_DETAILS.email}
                    </span>
                  </div>
                </a>

                <a
                  href={CONTACT_DETAILS.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 p-3 bg-white border border-slate-200 hover:border-[#B68D40] rounded-md transition-colors group focus-visible:outline-2 focus-visible:outline-[#0F294A]"
                >
                  <Share2 className="w-4 h-4 text-[#0F294A] mt-0.5 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold text-slate-500">
                      {CONTACT_DETAILS.facebookLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#0F294A] font-medium group-hover:underline break-all">
                      <span>{CONTACT_DETAILS.facebookDisplay}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#B68D40] shrink-0" />
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Embedded Google Map for DIU Ashulia */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-slate-50 border border-slate-200 rounded-lg overflow-hidden">
            <div className="w-full h-[340px] sm:h-[400px] lg:flex-1 bg-slate-200">
              <iframe
                title="Daffodil International University Location Map — Ashulia, Savar, Bangladesh"
                src="https://maps.google.com/maps?q=Daffodil+International+University,+Daffodil+Smart+City,+Ashulia,+Savar,+Bangladesh&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="px-5 py-4 bg-white border-t border-slate-200 flex items-center justify-center gap-2 text-sm font-semibold text-[#0F294A]">
              <MapPin className="w-4 h-4 text-[#B68D40] shrink-0" />
              <span>Daffodil International University · {PERSONAL_INFO.campusLocation}</span>
            </div>
          </div>
        </div>

        {/* 2-Image Campus Showcase Strip (Directly matching reference site's Visit Me image row) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <figure className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
            <div
              className="w-full overflow-hidden rounded-sm bg-slate-100"
              style={{ aspectRatio: '985 / 523' }}
            >
              <img
                src="./assets/aistudio/u2_d66e30ff.jpeg"
                alt="Aerial view of Daffodil International University Smart City Campus"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="pt-2.5 pb-1 px-1 text-xs text-slate-600 text-center">
              Daffodil International University — Daffodil Smart City Campus
            </figcaption>
          </figure>

          <figure className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
            <div
              className="w-full overflow-hidden rounded-sm bg-slate-100"
              style={{ aspectRatio: '985 / 523' }}
            >
              <img
                src="./assets/aistudio/u1_00b9da8c.jpeg"
                alt="Campus surroundings and greenery in Ashulia, Savar"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="pt-2.5 pb-1 px-1 text-xs text-slate-600 text-center">
              Ashulia, Savar, Bangladesh — University Surroundings
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
