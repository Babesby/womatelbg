import React, { useEffect, useState } from 'react';
import './WomateHeroBackdrop.css';

const slides = [
  { src: '/assets/hero/womate-climate-flood.webp', motion: 'dissolve' },
  { src: '/assets/hero/womate-women-nature.webp', motion: 'breathe' },
  { src: '/assets/hero/womate-global-women.webp', motion: 'drift' },
  { src: '/assets/hero/womate-tree-planting.webp', motion: 'rise' },
];

/** Decorative only: homepage content remains the sole interactive foreground. */
export default function WomateHeroBackdrop() {
  const [active, setActive] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduceMotion(preference.matches);
    sync();
    preference.addEventListener?.('change', sync);
    return () => preference.removeEventListener?.('change', sync);
  }, []);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const advance = () => {
      if (!document.hidden) setActive((index) => (index + 1) % slides.length);
    };
    const timer = window.setInterval(advance, 7500);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <div className="wmHeroBackdrop" aria-hidden="true">
      {slides.map((slide, index) => (
        <div
          key={slide.src}
          className={`wmHeroBackdropSlide wmHeroBackdropSlide--${slide.motion}${active === index ? ' is-active' : ''}`}
        >
          <img
            src={slide.src}
            alt=""
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority="low"
            draggable="false"
          />
        </div>
      ))}
    </div>
  );
}
