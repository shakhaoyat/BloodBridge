'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Scroll-triggered reveal using transform & opacity.
 * Respects prefers-reduced-motion automatically.
 */
export function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      } ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Smooth count-up animation for statistics and fundraising amounts.
 */
export function CountUpNumber({ value = 0, duration = 900, format = (v) => String(v) }) {
  const [display, setDisplay] = useState(0);
  const target = Number(value) || 0;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(target);
      return;
    }

    let raf;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(target * eased);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return <>{format(display)}</>;
}

/**
 * Animated fundraising progress bar.
 */
export function AnimatedProgressBar({ percentage = 0, className = '' }) {
  const [width, setWidth] = useState(0);
  const clamped = Math.max(0, Math.min(100, percentage));

  useEffect(() => {
    const id = requestAnimationFrame(() => setWidth(clamped));
    return () => cancelAnimationFrame(id);
  }, [clamped]);

  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-[var(--bg-surface-muted)] ${className}`}>
      <div
        style={{ width: `${width}%` }}
        className="h-full rounded-full bg-gradient-to-r from-[#650D1B] via-[#A6192E] to-[#C5A46D] transition-[width] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
      />
    </div>
  );
}
