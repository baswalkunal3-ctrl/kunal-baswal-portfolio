import { EXPERIENCE_DATA } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-10 sm:py-18 px-4 sm:px-6 bg-[#04080f]">
      <div className="max-w-6xl mx-auto">
        <div className="reveal mb-6 sm:mb-10">
          <div className="text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase text-[#3b82f6] mb-1.5 sm:mb-2">
            Career Journey
          </div>
          <h2 className="font-display font-bold text-xl sm:text-4xl tracking-[-0.03em] text-[#e8edf5] mb-1.5 sm:mb-2">
            Work Experience
          </h2>
          <p className="text-[13px] sm:text-[15px] text-[#6b7a99] max-w-md">
            Hands-on experience managing real campaigns, real budgets, and measurable brand growth across three companies.
          </p>
        </div>

        {/* Clean Compact Timeline List */}
        <div className="relative space-y-4 sm:space-y-6 before:hidden md:before:block before:content-[''] before:absolute before:left-[15px] before:top-4 before:bottom-4 before:w-px before:bg-[#1a2540]">
          {EXPERIENCE_DATA.map((exp, idx) => (
            <div key={exp.id} className="relative md:pl-11 reveal">
              <div
                aria-hidden="true"
                className={`hidden md:flex items-center justify-center w-8 h-8 rounded-full border text-[11px] font-display font-bold absolute left-0 top-5 ${
                  exp.isCurrent
                    ? 'bg-[#2563eb] border-[#3b82f6] text-white'
                    : 'bg-[#0c1220] border-[#1a2540] text-[#60a5fa]'
                }`}
              >
                0{idx + 1}
              </div>

              <article
                className={`exp-card rounded-xl p-4 sm:p-6 border transition-all duration-200 sm:hover:-translate-y-0.5 ${
                  exp.isCurrent
                    ? 'border-[#2563eb]/35 bg-gradient-to-br from-[#0f1628] to-[#0c1220]'
                    : 'border-[#1a2540] bg-[#0c1220]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-3 sm:pb-4 border-b border-[#141c2e]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5 sm:mb-2">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.08em] uppercase px-2.5 py-0.5 rounded-full border ${
                          exp.isCurrent
                            ? 'bg-[#22c55e]/10 border-[#22c55e]/25 text-[#22c55e]'
                            : 'bg-[#64748b]/10 border-[#64748b]/20 text-[#6b7a99]'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        {exp.isCurrent ? 'Currently Working' : exp.employmentType}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-base sm:text-xl text-[#e8edf5]">
                      {exp.companyUrl ? (
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#3b82f6] transition-colors"
                        >
                          {exp.company}
                        </a>
                      ) : (
                        exp.company
                      )}
                    </h3>
                    <div className="text-xs sm:text-[13px] font-semibold text-[#60a5fa] mt-0.5">
                      {exp.designation}
                    </div>
                  </div>

                  <div className="text-[11px] sm:text-xs text-[#6b7a99] sm:text-right shrink-0 flex flex-wrap sm:block gap-x-2">
                    <div className="text-[#e8edf5] font-medium">{exp.duration}</div>
                    <div className="sm:mt-0.5">{exp.location}</div>
                  </div>
                </div>

                {exp.highlights.length > 0 && (
                  <ul className="mt-2.5 sm:mt-3 divide-y divide-[#141c2e]">
                    {exp.highlights.map((point, i) => (
                      <li
                        key={i}
                        className="py-1.5 pl-3.5 sm:pl-4 relative text-xs sm:text-[13px] text-[#6b7a99] leading-relaxed"
                      >
                        <span
                          className="absolute left-0 top-2 text-[#3b82f6] text-[10px] sm:text-[11px]"
                          aria-hidden="true"
                        >
                          ▸
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
