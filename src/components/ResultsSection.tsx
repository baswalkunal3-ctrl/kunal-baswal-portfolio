import {
  Megaphone,
  Search,
  Instagram,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  VERIFIED_KPI_HIGHLIGHTS,
  CAMPAIGN_RESULTS_DATA,
  type CampaignResult,
} from '../data/portfolioData';
import { useSwipeCarousel } from '../hooks/useSwipeCarousel';

function PlatformIcon({ type }: { type: CampaignResult['platformType'] }) {
  const cls = 'w-4 h-4 text-white';
  switch (type) {
    case 'meta':
      return (
        <div
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: 'linear-gradient(135deg, #1877f2, #0d5dbf)' }}
        >
          <Megaphone className={cls} />
        </div>
      );
    case 'google':
      return (
        <div
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: 'linear-gradient(135deg, #4285f4, #0f52ba)' }}
        >
          <Search className={cls} />
        </div>
      );
    case 'instagram':
      return (
        <div
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)' }}
        >
          <Instagram className={cls} />
        </div>
      );
    case 'shopify':
      return (
        <div
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: 'linear-gradient(135deg, #96bf48, #5e8e3e)' }}
        >
          <ShoppingBag className={cls} />
        </div>
      );
  }
}

export default function ResultsSection() {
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
  } = useSwipeCarousel(CAMPAIGN_RESULTS_DATA.length);

  return (
    <section
      id="results"
      className="py-10 sm:py-18 px-4 sm:px-6 bg-[#080d17] border-y border-[#141c2e] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="reveal mb-6 sm:mb-8">
          <div className="text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase text-[#3b82f6] mb-1.5 sm:mb-2">
            Proof of Work
          </div>
          <h2 className="font-display font-bold text-xl sm:text-4xl tracking-[-0.03em] text-[#e8edf5] mb-1.5 sm:mb-2">
            Real Campaign Results
          </h2>
          <p className="text-[13px] sm:text-[15px] text-[#6b7a99] max-w-md">
            Actual numbers from live campaigns. No estimates — straight from the dashboards.
          </p>
        </div>

        {/* Verified 6-Metric Highlight Strip */}
        <div className="reveal mb-6 sm:mb-8 bg-[#1a2540] border border-[#1a2540] rounded-xl overflow-hidden grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px">
          {VERIFIED_KPI_HIGHLIGHTS.map((kpi) => (
            <div key={kpi.label} className="bg-[#0c1220] p-3 sm:p-4">
              <div className="font-display font-bold text-lg sm:text-2xl text-[#60a5fa] tabular-nums leading-tight">
                {kpi.value}
              </div>
              <div className="text-[11px] font-semibold text-[#e8edf5] mt-1">
                {kpi.label}
              </div>
              <div className="text-[10px] text-[#6b7a99] mt-0.5">{kpi.context}</div>
            </div>
          ))}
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
          aria-label="Campaign results"
          className={`reveal flex overflow-x-auto no-scrollbar overscroll-x-contain sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-4 sm:overflow-visible ${
            isDragging
              ? 'snap-none cursor-grabbing sm:cursor-auto'
              : 'snap-x snap-mandatory scroll-smooth sm:snap-none'
          }`}
        >
          {CAMPAIGN_RESULTS_DATA.map((result) => (
            <article
              key={result.id}
              className="result-card w-full shrink-0 snap-center sm:w-auto sm:shrink bg-[#0c1220] border border-[#1a2540] hover:border-[#2563eb]/35 rounded-xl overflow-hidden transition-all duration-200 sm:hover:-translate-y-1 flex flex-col justify-between"
            >
              <div className="px-4 py-3 sm:px-5 sm:py-4 border-b border-[#1a2540] flex items-center gap-3">
                <PlatformIcon type={result.platformType} />
                <div className="min-w-0">
                  <div className="text-[10px] font-medium text-[#6b7a99] uppercase tracking-[0.08em] truncate">
                    {result.platform}
                  </div>
                  <h3 className="font-display font-semibold text-[13px] sm:text-sm text-[#e8edf5] truncate mt-0.5">
                    {result.title}
                  </h3>
                </div>
              </div>

              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <p className="text-xs sm:text-[13px] text-[#6b7a99] leading-relaxed mb-3.5 sm:mb-4">
                  {result.description}
                </p>

                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#141c2e]">
                  {result.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="font-display font-bold text-sm sm:text-base text-[#60a5fa] tabular-nums">
                        {m.value}
                      </div>
                      <div className="text-[9px] sm:text-[10px] text-[#4a5568] uppercase tracking-[0.06em] mt-0.5">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile-Only Pagination Dots & Controls */}
        <div className="sm:hidden mt-3 flex items-center justify-between gap-3">
          <div className="text-[11px] font-medium text-[#6b7a99] tabular-nums">
            <span className="text-[#e8edf5] font-semibold">{activeSlide + 1}</span>
            {' / '}
            {CAMPAIGN_RESULTS_DATA.length}
          </div>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Campaign result slides">
            {CAMPAIGN_RESULTS_DATA.map((result, idx) => (
              <button
                key={result.id}
                type="button"
                role="tab"
                aria-selected={activeSlide === idx}
                aria-label={`View ${result.title} (slide ${idx + 1})`}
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
              aria-label="Previous campaign result"
              className="w-8 h-8 rounded-lg border border-[#1a2540] bg-[#0c1220] text-[#e8edf5] disabled:opacity-40 flex items-center justify-center transition-colors hover:border-[#3b82f6]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              disabled={activeSlide === CAMPAIGN_RESULTS_DATA.length - 1}
              aria-label="Next campaign result"
              className="w-8 h-8 rounded-lg border border-[#1a2540] bg-[#0c1220] text-[#e8edf5] disabled:opacity-40 flex items-center justify-center transition-colors hover:border-[#3b82f6]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
