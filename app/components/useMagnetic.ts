'use client';

import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';

/**
 * Subtle magnetic hover: nudges the element a few pixels toward the cursor
 * while it's inside (plus a little padding), springing back on leave.
 * Fully inert on touch devices and for users who prefer reduced motion.
 */
export default function useMagnetic<T extends HTMLElement>(
  strength = 0.35,
  maxOffset = 14
): RefObject<T | null> {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return;

    const handleMove = (event: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = event.clientX - cx;
      const dy = event.clientY - cy;
      const x = Math.max(-maxOffset, Math.min(maxOffset, dx * strength));
      const y = Math.max(-maxOffset, Math.min(maxOffset, dy * strength));
      el.style.transition = 'transform 0.15s ease-out';
      el.style.transform = `translate(${x}px, ${y}px)`;
    };

    const handleLeave = () => {
      el.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
      el.style.transform = '';
    };

    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);
    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
    };
  }, [strength, maxOffset]);

  return ref;
}
