import { Download } from 'lucide-react';
import {
  HERO_DATA,
  RESUME_PATH,
  RESUME_FILENAME,
  CONTACT_DATA,
} from '../data/portfolioData';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative pt-20 pb-10 sm:pt-32 sm:pb-20 px-4 sm:px-6 overflow-hidden bg-[#04080f]"
    >
      <div className="hero-mesh" aria-hidden="true" />
      <div className="hero-lines" aria-hidden="true" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="max-w-3xl">
          <div className="hero-anim-1 inline-flex items-center gap-2 border border-[#2563eb]/30 bg-[#2563eb]/[0.07] px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full mb-4 sm:mb-7">
            <span
              className="w-1.5 h-1.5 sm:w-[7px] sm:h-[7px] rounded-full bg-[#22c55e] shadow-[0_0_8px_#22c55e] badge-dot-breathe"
              aria-hidden="true"
            />
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.09em] uppercase text-[#60a5fa]">
              Open to Opportunities
            </span>
          </div>

          <p className="hero-anim-2 text-[11px] sm:text-sm text-[#6b7a99] tracking-[0.05em] mb-1.5 sm:mb-2.5">
            {HERO_DATA.title} — New Delhi, India
          </p>

          <h1 className="hero-anim-3 font-display font-bold text-[2rem] sm:text-6xl lg:text-[4.25rem] leading-[1.04] sm:leading-[0.98] tracking-[-0.03em] text-[#e8edf5] mb-2.5 sm:mb-4">
            {HERO_DATA.name}
          </h1>

          <p className="hero-anim-4 text-[13px] sm:text-lg text-[#6b7a99] font-normal leading-relaxed mb-3 sm:mb-5">
            Specialist in{' '}
            <strong className="text-[#e8edf5] font-semibold">
              {HERO_DATA.specializations.join(' · ')}
            </strong>
          </p>

          <p className="hero-anim-5 text-[13px] sm:text-base text-[#6b7a99] leading-[1.6] sm:leading-[1.75] max-w-xl mb-5 sm:mb-8">
            {HERO_DATA.intro}
          </p>

          <div className="hero-anim-6 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-3">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-1 px-3 py-2.5 sm:px-5 sm:py-2.5 rounded-lg bg-[#2563eb] hover:bg-[#3b82f6] text-white font-semibold text-xs sm:text-[13px] transition-all duration-200 sm:hover:-translate-y-0.5 sm:hover:shadow-[0_10px_30px_rgba(37,99,235,0.35)] whitespace-nowrap"
            >
              Explore Projects ↓
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center px-3 py-2.5 sm:px-4 sm:py-2.5 rounded-lg border border-[#1a2540] hover:border-[#4a5568] hover:bg-white/[0.03] text-[#6b7a99] hover:text-[#e8edf5] font-medium text-xs sm:text-[13px] transition-all duration-200 sm:hover:-translate-y-0.5 whitespace-nowrap"
            >
              Contact Me
            </a>

            <a
              href={RESUME_PATH}
              download={RESUME_FILENAME}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 sm:px-4 sm:py-2.5 rounded-lg border border-[#1a2540] hover:border-[#3b82f6]/60 hover:bg-[#2563eb]/[0.08] text-[#e8edf5] font-medium text-xs sm:text-[13px] transition-all duration-200 sm:hover:-translate-y-0.5 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-[#60a5fa] shrink-0" />
              <span>Download Resume</span>
            </a>

            <a
              href={CONTACT_DATA.whatsappAuditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-3 py-2.5 sm:px-4 sm:py-2.5 rounded-lg border border-[#1a2540] hover:border-[#4a5568] hover:bg-white/[0.03] text-[#6b7a99] hover:text-[#e8edf5] font-medium text-xs sm:text-[13px] transition-all duration-200 sm:hover:-translate-y-0.5 whitespace-nowrap"
            >
              Free Audit
            </a>
          </div>
        </div>

        {/* Crisp Borderless-Gap Hero Stats Strip */}
        <div className="hero-anim-7 mt-7 sm:mt-12 border border-[#1a2540] rounded-xl overflow-hidden bg-[#1a2540] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px">
          {HERO_DATA.heroStats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`bg-[#0c1220] px-3.5 py-3 sm:px-5 sm:py-5 relative group transition-colors hover:bg-[#0f1628] ${
                idx === 4 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#2563eb] to-[#06b6d4] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <div className="font-display font-bold text-lg sm:text-[1.75rem] text-[#e8edf5] leading-none mb-1 sm:mb-1.5 tabular-nums">
                {stat.value}
              </div>
              <div className="text-[10px] sm:text-[11px] text-[#6b7a99] uppercase tracking-[0.08em]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
