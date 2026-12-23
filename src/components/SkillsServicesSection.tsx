import {
  Megaphone,
  Search,
  Link2,
  Instagram,
  ShoppingBag,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  SKILLS_DATA,
  SERVICES_DATA,
  CONTACT_DATA,
  type SkillGroup,
} from '../data/portfolioData';
import { useSwipeCarousel } from '../hooks/useSwipeCarousel';

function SkillIcon({ name }: { name: SkillGroup['iconName'] }) {
  const cls = 'w-4 h-4 sm:w-5 sm:h-5 text-[#60a5fa]';
  switch (name) {
    case 'megaphone':
      return <Megaphone className={cls} />;
    case 'search':
      return <Search className={cls} />;
    case 'link':
      return <Link2 className={cls} />;
    case 'instagram':
      return <Instagram className={cls} />;
    case 'shoppingBag':
      return <ShoppingBag className={cls} />;
    case 'mapPin':
      return <MapPin className={cls} />;
  }
}

export default function SkillsServicesSection() {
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
  } = useSwipeCarousel(SKILLS_DATA.length);

  return (
    <>
      {/* Core Skills */}
      <section
        id="skills"
        className="py-10 sm:py-18 px-4 sm:px-6 bg-[#080d17] border-y border-[#141c2e] overflow-hidden"
      >
        <div className="max-w-6xl mx-auto">
          <div className="reveal mb-6 sm:mb-10">
            <div className="text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase text-[#3b82f6] mb-1.5 sm:mb-2">
              What I Do
            </div>
            <h2 className="font-display font-bold text-xl sm:text-4xl tracking-[-0.03em] text-[#e8edf5] mb-1.5 sm:mb-2">
              Core Skills
            </h2>
            <p className="text-[13px] sm:text-[15px] text-[#6b7a99] max-w-md">
              Performance marketing, organic growth, and digital presence management across all major platforms.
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
            aria-label="Core skills"
            className={`reveal flex overflow-x-auto no-scrollbar overscroll-x-contain sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-4 sm:overflow-visible ${
              isDragging
                ? 'snap-none cursor-grabbing sm:cursor-auto'
                : 'snap-x snap-mandatory scroll-smooth sm:snap-none'
            }`}
          >
            {SKILLS_DATA.map((skill) => (
              <div
                key={skill.id}
                className="skill-card w-full shrink-0 snap-center sm:w-auto sm:shrink bg-[#0c1220] border border-[#1a2540] hover:border-[#2563eb]/40 rounded-xl p-4 sm:p-5 transition-all duration-200 sm:hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#2563eb]/10 border border-[#2563eb]/20 flex items-center justify-center mb-2.5 sm:mb-3.5">
                    <SkillIcon name={skill.iconName} />
                  </div>
                  <h3 className="font-display font-semibold text-[15px] sm:text-base text-[#e8edf5] mb-1 sm:mb-1.5">
                    {skill.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#6b7a99] leading-relaxed mb-3 sm:mb-4">
                    {skill.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="text-[10px] sm:text-[11px] px-2 sm:px-2.5 py-0.5 rounded-full bg-[#2563eb]/[0.08] border border-[#2563eb]/20 text-[#60a5fa] font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Mobile-Only Pagination Dots & Controls */}
          <div className="sm:hidden mt-3 flex items-center justify-between gap-3">
            <div className="text-[11px] font-medium text-[#6b7a99] tabular-nums">
              <span className="text-[#e8edf5] font-semibold">{activeSlide + 1}</span>
              {' / '}
              {SKILLS_DATA.length}
            </div>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Core skill slides">
              {SKILLS_DATA.map((skill, idx) => (
                <button
                  key={skill.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSlide === idx}
                  aria-label={`View ${skill.title} (slide ${idx + 1})`}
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
                aria-label="Previous skill"
                className="w-8 h-8 rounded-lg border border-[#1a2540] bg-[#0c1220] text-[#e8edf5] disabled:opacity-40 flex items-center justify-center transition-colors hover:border-[#3b82f6]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                disabled={activeSlide === SKILLS_DATA.length - 1}
                aria-label="Next skill"
                className="w-8 h-8 rounded-lg border border-[#1a2540] bg-[#0c1220] text-[#e8edf5] disabled:opacity-40 flex items-center justify-center transition-colors hover:border-[#3b82f6]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services — Kunal DIGI HUB */}
      <section id="services" className="py-10 sm:py-18 px-4 sm:px-6 bg-[#04080f]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-10 reveal">
            <div>
              <div className="text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase text-[#3b82f6] mb-1.5 sm:mb-2">
                Kunal DIGI HUB
              </div>
              <h2 className="font-display font-bold text-xl sm:text-4xl tracking-[-0.03em] text-[#e8edf5] mb-1.5 sm:mb-2">
                Services
              </h2>
              <p className="text-[13px] sm:text-[15px] text-[#6b7a99] max-w-md">
                Freelance work for brands that want more leads and sales, not just more likes.
              </p>
            </div>

            <a
              href={CONTACT_DATA.whatsappAuditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg bg-[#2563eb] hover:bg-[#3b82f6] text-white font-semibold text-xs sm:text-[13px] transition-all duration-200 sm:hover:-translate-y-0.5 whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              Book a Free Audit
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {SERVICES_DATA.map((service) => (
              <div
                key={service.id}
                className="svc-card reveal bg-[#0c1220] border border-[#1a2540] hover:border-[#2563eb]/40 rounded-xl p-4 sm:p-5 transition-all duration-200 sm:hover:-translate-y-1"
              >
                <div className="text-[10px] sm:text-[11px] font-bold text-[#3b82f6] mb-1.5 sm:mb-2 tabular-nums">
                  {service.number}
                </div>
                <h3 className="font-display font-semibold text-[15px] sm:text-base text-[#e8edf5] mb-1.5 sm:mb-2">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#6b7a99] leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
