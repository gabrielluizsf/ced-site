'use client';

import { useEffect, useRef, type ReactNode } from 'react';

// Publishes the scroll offset as --scroll; layers translate by a fraction of it in CSS.
export function Parallax({ children, className }: { children: ReactNode; className: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const apply = () => {
      frame = 0;
      element.style.setProperty('--scroll', `${Math.min(window.scrollY, element.offsetHeight)}`);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <section ref={ref} className={className}>{children}</section>;
}
