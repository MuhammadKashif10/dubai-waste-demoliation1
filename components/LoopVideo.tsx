'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Decorative looping video for content sections. Loads nothing until it scrolls into view,
 * plays only while visible, has a visible pause control (WCAG 2.2.2) and respects reduced motion.
 */
export default function LoopVideo({ src, poster, className = '' }: { src: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      userPaused.current = true;
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) {
          v.play().then(() => setPaused(false)).catch(() => setPaused(true));
        } else if (!entry.isIntersecting) {
          v.pause();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().then(() => setPaused(false)).catch(() => undefined);
    } else {
      userPaused.current = true;
      v.pause();
      setPaused(true);
    }
  };

  return (
    <div className={`loop-video ${className}`}>
      <video ref={ref} className="ph" poster={poster} muted loop playsInline preload="none" aria-hidden="true">
        <source src={src} type="video/mp4" />
      </video>
      <button className="btn-line loop-btn" type="button" onClick={toggle}>
        {paused ? 'Play video' : 'Pause video'}
      </button>
    </div>
  );
}
