import { GraduationCap, ChevronLeft, ChevronRight } from 'lucide-react';
import { EDUCATION_DATA, TOOLS_DATA } from '../data/portfolioData';
import { useSwipeCarousel } from '../hooks/useSwipeCarousel';

export default function EducationToolsSection() {
  const {
    containerRef,
    activeSlide,
    isDragging,
    handleScroll,
    goToSlide,
    prevSlide,
    nextSlide,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    onPointerLeave,
  } = useSwipeCarousel(EDUCATION_DATA.length);

  return (
    <>
      {/* Education */}
      <section
        id="education"
        className="py-10 sm:py-18 px-4 sm:px-6 bg-[#04080f] overflow-hidden"
      >
        <div className="max-w-6xl mx-auto">
          <div className="reveal mb-6 sm:mb-9">
            <div className="text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase text-[#3b82f6] mb-1.5 sm:mb-2">
              Qualifications
            </div>
            <h2 className="font-display font-bold text-xl sm:text-4xl tracking-[-0.03em] text-[#e8edf5] mb-1.5 sm:mb-2">
              Education
            </h2>
            <p className="text-[13px] sm:text-[15px] text-[#6b7a99] max-w-md">
              Strong academic foundation combined with professional digital marketing certifications.
            </p>
          </div>

          {/* Mobile-Only Horizontal Swipe Slider (< sm) -> Preserved Desktop Grid (sm+) */}
          <div
            ref={containerRef}
            onScroll={handleScroll}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
            onPointerLeave={onPointerLeave}
            aria-label="Education qualifications"
            className={`reveal flex overflow-x-auto no-scrollbar overscroll-x-contain sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-4 sm:overflow-visible ${
              isDragging
                ? 'snap-none cursor-grabbing sm:cursor-auto'
                : 'snap-x snap-mandatory scroll-smooth sm:snap-none'
            }`}
          >
            {EDUCATION_DATA.map((edu) => (
              <div
                key={edu.id}
                className="w-full shrink-0 snap-center sm:w-auto sm:shrink bg-[#0c1220] border border-[#1a2540] hover:border-[#2563eb]/35 rounded-xl p-4 sm:p-5 transition-all duration-200 sm:hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#2563eb]/10 border border-[#2563eb]/20 flex items-center justify-center mb-2.5 sm:mb-3">
                    <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#60a5fa]" />
                  </div>
                  <h3 className="font-display font-semibold text-sm sm:text-[15px] text-[#e8edf5] leading-snug mb-1 sm:mb-1.5">
                    {edu.degree}
                  </h3>
                  <div className="text-xs text-[#60a5fa] mb-2">
                    {edu.instituteUrl ? (
                      <a
                        href={edu.instituteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#3b82f6] hover:underline transition-colors"
                      >
                        {edu.institute}
                      </a>
                    ) : (
                      <span>{edu.institute}</span>
                    )}
                  </div>
                </div>
                <div className="text-[11px] text-[#4a5568] pt-2 border-t border-[#141c2e]">
                  {edu.status}
                </div>
              </div>
            ))}
          </div>

          {/* Mobile-Only Pagination Dots & Controls */}
          <div className="sm:hidden mt-3 flex items-center justify-between gap-3">
            <div className="text-[11px] font-medium text-[#6b7a99] tabular-nums">
              <span className="text-[#e8edf5] font-semibold">{activeSlide + 1}</span>
              {' / '}
              {EDUCATION_DATA.length}
            </div>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Education slides">
              {EDUCATION_DATA.map((edu, idx) => (
                <button
                  key={edu.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSlide === idx}
                  aria-label={`View ${edu.degree} (slide ${idx + 1})`}
                  onClick={() => goToSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    activeSlide === idx
                      ? 'w-4 bg-[#3b82f6]'
                      : 'w-1.5 bg-[#1a2540] hover:bg-[#60a5fa]'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prevSlide}
                disabled={activeSlide === 0}
                aria-label="Previous education entry"
                className="w-8 h-8 rounded-lg border border-[#1a2540] bg-[#0c1220] text-[#e8edf5] disabled:opacity-40 flex items-center justify-center transition-colors hover:border-[#3b82f6]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                disabled={activeSlide === EDUCATION_DATA.length - 1}
                aria-label="Next education entry"
                className="w-8 h-8 rounded-lg border border-[#1a2540] bg-[#0c1220] text-[#e8edf5] disabled:opacity-40 flex items-center justify-center transition-colors hover:border-[#3b82f6]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Tools I Use Daily */}
      <section
        id="tools"
        className="py-10 sm:py-18 px-4 sm:px-6 bg-[#080d17] border-y border-[#141c2e]"
      >
        <div className="max-w-6xl mx-auto">
          <div className="reveal mb-5 sm:mb-8">
            <div className="text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase text-[#3b82f6] mb-1.5 sm:mb-2">
              Tech Stack
            </div>
            <h2 className="font-display font-bold text-xl sm:text-4xl tracking-[-0.03em] text-[#e8edf5] mb-1.5 sm:mb-2">
              Tools I Use Daily
            </h2>
            <p className="text-[13px] sm:text-[15px] text-[#6b7a99] max-w-md">
              Industry-standard platforms and tools I use to plan, execute, and optimize campaigns.
            </p>
          </div>

          <div className="reveal flex flex-wrap gap-2 sm:gap-2.5">
            {TOOLS_DATA.map((tool) => (
              <div
                key={tool.name}
                className="tool-chip inline-flex items-center gap-2 bg-[#0c1220] border border-[#1a2540] hover:border-[#2563eb]/45 hover:text-[#60a5fa] hover:bg-[#2563eb]/[0.07] rounded-full px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-[13px] font-medium text-[#e8edf5] transition-all duration-200 sm:hover:-translate-y-0.5 cursor-default"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6] shrink-0" />
                <span>{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
