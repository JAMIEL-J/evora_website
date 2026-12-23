'use client';

import { useState, useEffect } from 'react';
import { HERO_SLIDES, HERO_MARQUEE_ITEMS } from '@/data/storefrontData';

export default function HeroSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[active];

  return (
    <section className="hero-section" aria-label="Featured collections">
      <div className="container">
        <div className="sage-hero-card">
          <div className="sage-hero-copy">
            <span className="hero-white-pill">{slide.pill}</span>
            <h1 className="sage-hero-title">{slide.title}</h1>
            <p className="sage-hero-sub">{slide.subtitle}</p>
            <div className="sage-hero-actions">
              <a href={slide.href} className="btn-forest-pill">
                {slide.cta}
              </a>
            </div>
          </div>

          <div className="sage-hero-media">
            <img src={slide.image} alt={slide.title} />
          </div>

          <div className="sage-hero-dots" role="tablist" aria-label="Hero slides">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === active}
                aria-label={`Slide ${idx + 1}`}
                className={`sage-dot ${idx === active ? 'is-active' : ''}`}
                onClick={() => setActive(idx)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="forest-marquee" aria-label="Store highlights">
        <div className="marquee-track">
          {[...HERO_MARQUEE_ITEMS, ...HERO_MARQUEE_ITEMS].map((text, idx) => (
            <span key={idx} className="forest-marquee-item">
              <span aria-hidden="true">✦</span>
              {text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
