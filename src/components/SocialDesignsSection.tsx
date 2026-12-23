import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Expand, Play, X } from 'lucide-react';
import { SOCIAL_DESIGNS_DATA, type SocialDesign } from '../data/portfolioData';
import { useSwipeCarousel } from '../hooks/useSwipeCarousel';

type FilterType = 'all' | 'image' | 'video';

export default function SocialDesignsSection() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredDesigns = SOCIAL_DESIGNS_DATA.filter((item) => {
    if (filter === 'all') return true;
    return item.mediaType === filter;
  });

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
  } = useSwipeCarousel(filteredDesigns.length);

  const activeDesign: SocialDesign | null =
    activeIndex !== null && filteredDesigns[activeIndex]
      ? filteredDesigns[activeIndex]
      : null;

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredDesigns.length === 0) return null;
      return (prev - 1 + filteredDesigns.length) % filteredDesigns.length;
    });
  }, [filteredDesigns.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredDesigns.length === 0) return null;
      return (prev + 1) % filteredDesigns.length;
    });
  }, [filteredDesigns.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const staticCount = SOCIAL_DESIGNS_DATA.filter((d) => d.mediaType === 'image').length;
  const videoCount = SOCIAL_DESIGNS_DATA.filter((d) => d.mediaType === 'video').length;

  return (
    <section
      id="social-designs"
      className="py-10 sm:py-18 px-4 sm:px-6 bg-[#080d17] border-y border-[#141c2e] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-9 reveal">
          <div>
            <div className="text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase text-[#3b82f6] mb-1.5 sm:mb-2">
              Canva Designs
            </div>
            <h2 className="font-display font-bold text-xl sm:text-4xl tracking-[-0.03em] text-[#e8edf5] mb-1.5 sm:mb-2">
              Social Media Designs
            </h2>
            <p className="text-[13px] sm:text-[15px] text-[#6b7a99] max-w-lg">
              Creative visuals and social media designs crafted to build engaging brand experiences.
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#0c1220] border border-[#1a2540] self-start md:self-auto"
            role="group"
            aria-label="Filter social media designs"
          >
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setActiveIndex(null);
              }}
              className={`px-2.5 py-1 sm:px-3 sm:py-1.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filter === 'all'
                  ? 'bg-[#2563eb] text-white'
                  : 'text-[#6b7a99] hover:text-[#e8edf5]'
              }`}
            >
              All ({SOCIAL_DESIGNS_DATA.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setFilter('image');
                setActiveIndex(null);
              }}
              className={`px-2.5 py-1 sm:px-3 sm:py-1.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filter === 'image'
                  ? 'bg-[#2563eb] text-white'
                  : 'text-[#6b7a99] hover:text-[#e8edf5]'
              }`}
            >
              Static ({staticCount})
            </button>
            <button
              type="button"
              onClick={() => {
                setFilter('video');
                setActiveIndex(null);
              }}
              className={`px-2.5 py-1 sm:px-3 sm:py-1.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filter === 'video'
                  ? 'bg-[#2563eb] text-white'
                  : 'text-[#6b7a99] hover:text-[#e8edf5]'
              }`}
            >
              Motion ({videoCount})
            </button>
          </div>
        </div>

        {/* MOBILE & TABLET: Horizontal Swipe Carousel (One Post at a Time) */}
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
            aria-label="Social media designs carousel"
            className={`flex overflow-x-auto no-scrollbar overscroll-x-contain select-none ${
              isDragging ? 'snap-none cursor-grabbing' : 'snap-x snap-mandatory scroll-smooth'
            }`}
          >
            {filteredDesigns.map((design, idx) => (
              <div key={design.id} className="w-full shrink-0 snap-center">
                <button
                  type="button"
                  onClick={() => {
                    if (!shouldSuppressClick()) setActiveIndex(idx);
                  }}
                  className="design-card group block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
                >
                  <div className="relative overflow-hidden rounded-xl border border-[#1a2540] bg-[#04080f] aspect-[4/5] max-h-[430px] sm:max-h-[520px] w-full mx-auto">
                    {design.mediaType === 'video' ? (
                      <>
                        <video
                          src={design.src}
                          muted
                          loop
                          playsInline
                          autoPlay
                          preload="metadata"
                          aria-label={design.title}
                          className="w-full h-full object-contain"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-[#04080f]/80 border border-[#1a2540] text-[#e8edf5] flex items-center justify-center"
                        >
                          <Play className="w-3 h-3 fill-current ml-0.5" />
                        </span>
                      </>
                    ) : (
                      <img
                        src={design.src}
                        alt={`${design.title} — ${design.client}`}
                        loading="lazy"
                        draggable={false}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                      />
                    )}

                    <span
                      aria-hidden="true"
                      className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#04080f]/80 border border-[#1a2540] text-[10px] font-medium text-[#e8edf5]"
                    >
                      <Expand className="w-3 h-3 text-[#60a5fa]" />
                      <span>Tap to view</span>
                    </span>
                  </div>

                  <div className="pt-2 flex items-baseline justify-between gap-2">
                    <span className="text-xs sm:text-[13px] font-medium text-[#e8edf5] truncate">
                      {design.title}
                    </span>
                    <span className="text-[11px] text-[#6b7a99] whitespace-nowrap shrink-0">
                      {design.client}
                    </span>
                  </div>
                </button>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <div className="text-[11px] font-medium text-[#6b7a99] tabular-nums">
              <span className="text-[#e8edf5] font-semibold">{activeSlide + 1}</span>
              {' / '}
              {filteredDesigns.length}
            </div>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Design slides">
              {filteredDesigns.map((design, idx) => (
                <button
                  key={design.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSlide === idx}
                  aria-label={`View ${design.title} (slide ${idx + 1})`}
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
                aria-label="Previous social media design"
                className="w-8 h-8 rounded-lg border border-[#1a2540] bg-[#0c1220] text-[#e8edf5] disabled:opacity-40 flex items-center justify-center transition-colors hover:border-[#3b82f6]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                disabled={activeSlide === filteredDesigns.length - 1}
                aria-label="Next social media design"
                className="w-8 h-8 rounded-lg border border-[#1a2540] bg-[#0c1220] text-[#e8edf5] disabled:opacity-40 flex items-center justify-center transition-colors hover:border-[#3b82f6]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* DESKTOP: Preserved Image-Focused Masonry Gallery */}
        <div className="hidden lg:block reveal columns-3 gap-4 space-y-4">
          {filteredDesigns.map((design, idx) => (
            <button
              key={design.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="design-card group block w-full break-inside-avoid text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
            >
              <div className="relative overflow-hidden rounded-xl border border-[#1a2540] hover:border-[#2563eb]/45 bg-[#0c1220] transition-colors">
                {design.mediaType === 'video' ? (
                  <>
                    <video
                      src={design.src}
                      muted
                      loop
                      playsInline
                      autoPlay
                      preload="metadata"
                      aria-label={design.title}
                      className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-[#04080f]/80 border border-[#1a2540] text-[#e8edf5] flex items-center justify-center"
                    >
                      <Play className="w-3 h-3 fill-current ml-0.5" />
                    </span>
                  </>
                ) : (
                  <img
                    src={design.src}
                    alt={`${design.title} — ${design.client}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                )}
              </div>

              <div className="pt-2 flex items-baseline justify-between gap-3">
                <span className="text-[13px] font-medium text-[#e8edf5] truncate group-hover:text-[#60a5fa] transition-colors">
                  {design.title}
                </span>
                <span className="text-[11px] text-[#6b7a99] whitespace-nowrap shrink-0">
                  {design.client}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeDesign && (
        <div
          className="fixed inset-0 z-[100] bg-[#04080f]/92 backdrop-blur-sm flex items-center justify-center p-3 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeDesign.title}
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-3xl bg-[#0c1220] rounded-xl overflow-hidden border border-[#1a2540]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 sm:px-5 sm:py-3.5 bg-[#080d17] border-b border-[#1a2540] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[10px] sm:text-[11px] font-medium text-[#60a5fa]">
                  {activeDesign.client} · {activeDesign.format}
                </div>
                <h3 className="font-display font-semibold text-sm sm:text-base text-[#e8edf5] truncate">
                  {activeDesign.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                className="w-8 h-8 rounded-lg border border-[#1a2540] hover:border-[#3b82f6] flex items-center justify-center text-[#e8edf5] transition-colors shrink-0"
                aria-label="Close lightbox"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative bg-[#04080f] flex items-center justify-center max-h-[75vh] p-3 sm:p-6">
              {activeDesign.mediaType === 'video' ? (
                <video
                  key={activeDesign.src}
                  src={activeDesign.src}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="max-h-[65vh] w-auto max-w-full rounded-lg bg-black"
                />
              ) : (
                <img
                  src={activeDesign.src}
                  alt={activeDesign.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[65vh] w-auto max-w-full object-contain rounded-lg"
                />
              )}

              {filteredDesigns.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#0c1220]/90 hover:bg-[#2563eb] border border-[#1a2540] text-[#e8edf5] flex items-center justify-center transition-colors"
                    aria-label="Previous design"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#0c1220]/90 hover:bg-[#2563eb] border border-[#1a2540] text-[#e8edf5] flex items-center justify-center transition-colors"
                    aria-label="Next design"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            <div className="px-4 py-2.5 sm:px-5 bg-[#080d17] border-t border-[#1a2540] flex items-center justify-between text-xs text-[#6b7a99]">
              <span>Canva Design</span>
              <span className="font-semibold text-[#e8edf5] tabular-nums">
                {(activeIndex ?? 0) + 1} / {filteredDesigns.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
