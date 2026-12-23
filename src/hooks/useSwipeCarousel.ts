import { useRef, useState, useCallback, useEffect, type PointerEvent } from 'react';

export function useSwipeCarousel(totalSlides: number) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    setActiveSlide(0);
    if (containerRef.current) {
      containerRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [totalSlides]);

  const handleScroll = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const el = containerRef.current;
      if (!el || el.clientWidth === 0) return;
      const idx = Math.round(el.scrollLeft / el.clientWidth);
      const clamped = Math.max(0, Math.min(totalSlides - 1, idx));
      setActiveSlide(clamped);
    });
  }, [totalSlides]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const goToSlide = useCallback(
    (index: number) => {
      const el = containerRef.current;
      if (!el) return;
      const clamped = Math.max(0, Math.min(totalSlides - 1, index));
      el.scrollTo({
        left: clamped * el.clientWidth,
        behavior: 'smooth',
      });
      setActiveSlide(clamped);
    },
    [totalSlides]
  );

  const prevSlide = useCallback(() => {
    goToSlide(activeSlide - 1);
  }, [activeSlide, goToSlide]);

  const nextSlide = useCallback(() => {
    goToSlide(activeSlide + 1);
  }, [activeSlide, goToSlide]);

  const onPointerDown = useCallback((e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = containerRef.current;
    if (!el || el.scrollWidth <= el.clientWidth + 2) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  }, []);

  const onPointerMove = useCallback((e: PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active) return;
    const el = containerRef.current;
    if (!el) return;
    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 6) {
      drag.moved = true;
    }
    el.scrollLeft = drag.startScrollLeft - dx;
  }, []);

  const finishMouseDrag = useCallback(() => {
    const drag = dragStateRef.current;
    if (!drag.active) return;
    drag.active = false;
    setIsDragging(false);

    const el = containerRef.current;
    if (el && el.clientWidth > 0) {
      const nearest = Math.round(el.scrollLeft / el.clientWidth);
      const clamped = Math.max(0, Math.min(totalSlides - 1, nearest));
      el.scrollTo({
        left: clamped * el.clientWidth,
        behavior: 'smooth',
      });
      setActiveSlide(clamped);
    }

    // Reset moved flag after click event phase completes
    setTimeout(() => {
      dragStateRef.current.moved = false;
    }, 50);
  }, [totalSlides]);

  const shouldSuppressClick = useCallback(() => {
    return dragStateRef.current.moved;
  }, []);

  return {
    containerRef,
    activeSlide,
    isDragging,
    handleScroll,
    goToSlide,
    prevSlide,
    nextSlide,
    onPointerDown,
    onPointerMove,
    onPointerUp: finishMouseDrag,
    onPointerCancel: finishMouseDrag,
    onPointerLeave: finishMouseDrag,
    shouldSuppressClick,
  };
}
