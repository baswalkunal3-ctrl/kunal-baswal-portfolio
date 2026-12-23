import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  Maximize2,
  X,
} from 'lucide-react';
import { WEBSITE_PROJECTS_DATA, type WebsiteProject } from '../data/portfolioData';
import { useSwipeCarousel } from '../hooks/useSwipeCarousel';

export default function WebsitesSection() {
  const [previewProject, setPreviewProject] = useState<WebsiteProject | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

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
    shouldSuppressClick,
  } = useSwipeCarousel(WEBSITE_PROJECTS_DATA.length);

  return (
    <section
      id="projects"
      className="py-10 sm:py-18 px-4 sm:px-6 bg-[#04080f] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="reveal mb-6 sm:mb-9">
          <div className="text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase text-[#3b82f6] mb-1.5 sm:mb-2">
            Built By Me
          </div>
          <h2 className="font-display font-bold text-xl sm:text-4xl tracking-[-0.03em] text-[#e8edf5] mb-1.5 sm:mb-2">
            Websites & Landing Pages
          </h2>
          <p className="text-[13px] sm:text-[15px] text-[#6b7a99] max-w-md">
            Live projects you can open and check yourself.
          </p>
        </div>

        {/* MOBILE & TABLET: Horizontal Swipe Carousel (One Project at a Time) */}
        <div className="lg:hidden reveal">
          <div
            ref={containerRef}
            onScroll={handleScroll}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
            onPointerLeave={onPointerLeave}
            role="region"
            aria-roledescription="carousel"
            aria-label="Websites and landing pages carousel"
            className={`flex overflow-x-auto no-scrollbar overscroll-x-contain select-none ${
              isDragging ? 'snap-none cursor-grabbing' : 'snap-x snap-mandatory scroll-smooth'
            }`}
          >
            {WEBSITE_PROJECTS_DATA.map((project, idx) => {
              const imgFailed = failedImages[project.id];

              return (
                <article
                  key={project.id}
                  className="website-card w-full shrink-0 snap-center bg-[#0c1220] border border-[#1a2540] rounded-xl overflow-hidden"
                >
                  <div className="relative aspect-[16/10] bg-[#0f1628] overflow-hidden border-b border-[#1a2540]">
                    {!imgFailed ? (
                      <img
                        src={project.screenshot}
                        alt={`${project.name} — ${project.category}`}
                        loading="lazy"
                        draggable={false}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-[#e8edf5]">
                        <Globe className="w-7 h-7 mb-2 text-[#60a5fa]" />
                        <div className="font-display font-semibold text-sm">
                          {project.name}
                        </div>
                        <div className="text-[11px] text-[#6b7a99] mt-0.5">{project.category}</div>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        if (!shouldSuppressClick()) setPreviewProject(project);
                      }}
                      aria-label={`Expand ${project.name} screenshot`}
                      className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-lg bg-[#04080f]/80 border border-[#1a2540] text-[#e8edf5] flex items-center justify-center"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="p-4 sm:p-5">
                    <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.08em] text-[#60a5fa] mb-1">
                      0{idx + 1} · {project.category}
                    </div>
                    <h3 className="font-display font-semibold text-base sm:text-lg text-[#e8edf5] mb-1.5">
                      {project.name}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#6b7a99] leading-relaxed mb-3.5">
                      {project.description}
                    </p>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        if (shouldSuppressClick()) e.preventDefault();
                      }}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#60a5fa] hover:text-[#3b82f6] transition-colors py-1"
                    >
                      <span>View Live Website</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <div className="text-[11px] font-medium text-[#6b7a99] tabular-nums">
              <span className="text-[#e8edf5] font-semibold">{activeSlide + 1}</span>
              {' / '}
              {WEBSITE_PROJECTS_DATA.length}
            </div>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Website slides">
              {WEBSITE_PROJECTS_DATA.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSlide === idx}
                  aria-label={`View ${project.name} (slide ${idx + 1})`}
                  onClick={() => goToSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    activeSlide === idx
                      ? 'w-5 bg-[#3b82f6]'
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
                aria-label="Previous website project"
                className="w-8 h-8 rounded-lg border border-[#1a2540] bg-[#0c1220] text-[#e8edf5] disabled:opacity-40 flex items-center justify-center transition-colors hover:border-[#3b82f6]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                disabled={activeSlide === WEBSITE_PROJECTS_DATA.length - 1}
                aria-label="Next website project"
                className="w-8 h-8 rounded-lg border border-[#1a2540] bg-[#0c1220] text-[#e8edf5] disabled:opacity-40 flex items-center justify-center transition-colors hover:border-[#3b82f6]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* DESKTOP: Preserved 3-Column Website Grid */}
        <div className="hidden lg:grid grid-cols-3 gap-5">
          {WEBSITE_PROJECTS_DATA.map((project, idx) => {
            const imgFailed = failedImages[project.id];

            return (
              <article
                key={project.id}
                className="website-card result-card reveal group bg-[#0c1220] border border-[#1a2540] hover:border-[#2563eb]/45 rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-[#0f1628] overflow-hidden border-b border-[#1a2540]">
                    {!imgFailed ? (
                      <img
                        src={project.screenshot}
                        alt={`${project.name} — ${project.category}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#e8edf5]">
                        <Globe className="w-8 h-8 mb-2 text-[#60a5fa]" />
                        <div className="font-display font-semibold text-base">
                          {project.name}
                        </div>
                        <div className="text-xs text-[#6b7a99] mt-1">{project.category}</div>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setPreviewProject(project)}
                      aria-label={`Expand ${project.name} screenshot`}
                      className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-lg bg-[#04080f]/80 border border-[#1a2540] text-[#e8edf5] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:border-[#3b82f6]"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="p-5 pb-3">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#60a5fa] mb-1">
                      0{idx + 1} · {project.category}
                    </div>
                    <h3 className="font-display font-semibold text-base text-[#e8edf5] mb-2">
                      {project.name}
                    </h3>
                    <p className="text-[13px] text-[#6b7a99] leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#60a5fa] hover:text-[#3b82f6] transition-colors"
                  >
                    <span>View Live Website ↗</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Screenshot Preview Lightbox */}
      {previewProject && (
        <div
          className="fixed inset-0 z-[100] bg-[#04080f]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${previewProject.name} screenshot preview`}
          onClick={() => setPreviewProject(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-[#0c1220] rounded-xl overflow-hidden border border-[#1a2540]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 sm:px-5 sm:py-3.5 bg-[#080d17] border-b border-[#1a2540] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="font-display font-semibold text-sm sm:text-base text-[#e8edf5] truncate">
                  {previewProject.name}
                </div>
                <div className="text-[11px] sm:text-xs text-[#6b7a99] truncate">
                  {previewProject.category} · {previewProject.displayDomain}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={previewProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#2563eb] hover:bg-[#3b82f6] text-white text-xs font-semibold transition-colors"
                >
                  <span>Visit Live</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewProject(null)}
                  className="w-8 h-8 rounded-lg border border-[#1a2540] hover:border-[#3b82f6] flex items-center justify-center text-[#e8edf5] transition-colors"
                  aria-label="Close preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="max-h-[78vh] overflow-y-auto bg-[#04080f]">
              <img
                src={previewProject.screenshot}
                alt={`${previewProject.name} full preview`}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
