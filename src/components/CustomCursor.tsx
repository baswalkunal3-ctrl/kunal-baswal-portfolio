import { useEffect, useRef } from 'react';

/**
 * Preserves the exact custom cursor design, easing, animation, and hover behavior
 * from the original portfolio (10px dot + 36px lagging ring, 0.12 lerp,
 * scale(2.5) / scale(1.5) and ring border highlight on interactive elements).
 */
export default function CustomCursor() {
  const curRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isFinePointer) return;

    document.body.classList.add('custom-cursor-active');

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let rafId = 0;

    const interactiveSelector =
      'a, button, .skill-card, .result-card, .tool-chip, .svc-card, .website-card, .design-card, .exp-card';

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };

    const setHoverState = (active: boolean) => {
      const cur = curRef.current;
      const ring = ringRef.current;
      if (!cur || !ring) return;
      if (active) {
        cur.style.transform = 'scale(2.5)';
        ring.style.transform = 'scale(1.5)';
        ring.style.borderColor = 'rgba(59, 130, 246, 0.7)';
      } else {
        cur.style.transform = 'scale(1)';
        ring.style.transform = 'scale(1)';
        ring.style.borderColor = 'rgba(59, 130, 246, 0.4)';
      }
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest(interactiveSelector)) {
        setHoverState(true);
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const related = e.relatedTarget as HTMLElement | null;
      if (
        target &&
        target.closest(interactiveSelector) &&
        (!related || !related.closest(interactiveSelector))
      ) {
        setHoverState(false);
      }
    };

    const animCursor = () => {
      const cur = curRef.current;
      const ring = ringRef.current;
      if (cur && ring) {
        cur.style.left = `${mx - 5}px`;
        cur.style.top = `${my - 5}px`;
        rx += (mx - rx) * 0.12;
        ry += (my - ry) * 0.12;
        ring.style.left = `${rx - 18}px`;
        ring.style.top = `${ry - 18}px`;
      }
      rafId = requestAnimationFrame(animCursor);
    };

    document.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver, { passive: true });
    document.addEventListener('mouseout', onMouseOut, { passive: true });
    rafId = requestAnimationFrame(animCursor);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={curRef} id="cur" className="cursor" aria-hidden="true" />
      <div ref={ringRef} id="ring" className="cursor-ring" aria-hidden="true" />
    </>
  );
}
