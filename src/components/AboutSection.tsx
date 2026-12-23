import { ABOUT_DATA } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-10 sm:py-18 px-4 sm:px-6 bg-[#080d17] border-y border-[#141c2e]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          <div className="lg:col-span-7 reveal">
            <div className="text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase text-[#3b82f6] mb-1.5 sm:mb-2">
              About Me
            </div>
            <h2 className="font-display font-bold text-xl sm:text-3xl tracking-[-0.02em] text-[#e8edf5] mb-3 sm:mb-4">
              {ABOUT_DATA.heading}
            </h2>
            <div className="space-y-3 text-[13px] sm:text-[15px] text-[#6b7a99] leading-[1.65] sm:leading-[1.75]">
              {ABOUT_DATA.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 reveal space-y-5 sm:space-y-6">
            <div className="border-t border-[#1a2540] pt-4">
              <div className="text-[10px] sm:text-[11px] font-bold tracking-[0.14em] uppercase text-[#60a5fa] mb-2.5 sm:mb-3">
                Core Expertise
              </div>
              <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs sm:text-[13px] text-[#e8edf5]">
                {ABOUT_DATA.focusAreas.map((area) => (
                  <li key={area} className="flex items-start gap-1.5 min-w-0">
                    <span className="text-[#3b82f6] text-xs mt-0.5 shrink-0" aria-hidden="true">
                      ▸
                    </span>
                    <span className="break-words">{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <dl className="border-t border-[#1a2540] divide-y divide-[#141c2e] text-xs sm:text-[13px]">
              {ABOUT_DATA.credentials.map((cred) => (
                <div key={cred.label} className="py-2 sm:py-2.5 flex justify-between gap-3">
                  <dt className="text-[#6b7a99] shrink-0">{cred.label}</dt>
                  <dd className="text-[#e8edf5] font-medium text-right break-words min-w-0">
                    {cred.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
