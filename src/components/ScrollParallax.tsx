import { useEffect, useRef, type ReactNode } from 'react';

interface ScrollParallaxProps {
  children: ReactNode;
  className?: string;
  /** Maximum vertical travel in pixels (shifts between -range and +range). */
  range?: number;
}

export function ScrollParallax({ children, className = '', range = 36 }: ScrollParallaxProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      inner.style.transform = 'none';
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = outer.getBoundingClientRect();
      const viewportH = window.innerHeight || 1;
      const centerDelta = rect.top + rect.height / 2 - viewportH / 2;
      const normalized = Math.max(-1, Math.min(1, centerDelta / (viewportH * 0.75)));
      const offsetY = -normalized * range;
      inner.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [range]);

  return (
    <div ref={outerRef} className={`relative w-full h-full overflow-hidden ${className}`}>
      <div
        ref={innerRef}
        style={{ top: -range, bottom: -range }}
        className="absolute inset-x-0 will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}
