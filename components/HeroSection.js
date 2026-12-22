'use client';

import { useState, useEffect } from 'react';
import { HERO_SLIDES, HERO_MARQUEE_ITEMS } from '@/data/storefrontData';
import { MotifArtwork } from './Icons';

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
    <section className="hero-section" aria-label="Featured promotions">
      <div className={`hero-banner hero-theme-${slide.theme}`}>
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="hero-badge">{slide.badge}</span>
            <p className="hero-eyebrow">{slide.eyebrow}</p>
            <h1 className="hero-title">{slide.title}</h1>
            <p className="hero-subtitle">{slide.subtitle}</p>
            <div className="hero-cta-row">
              <a href={slide.href} className="btn btn-primary">
                {slide.cta}
              </a>
              <a href="#collections" className="btn btn-outline">
                Browse Collections
              </a>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="hero-art-card">
              <MotifArtwork
                motif={slide.motif}
                size={112}
                stroke={slide.theme === 'espresso' || slide.theme === 'plum' ? '#F3D9A4' : '#7A5B32'}
              />
              <span className="hero-art-caption">EVORA · {slide.eyebrow}</span>
            </div>
          </div>
        </div>

        <div className="container hero-controls">
          <div className="hero-dots" role="tablist" aria-label="Hero slides">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === active}
                aria-label={`Slide ${idx + 1}`}
                className={`hero-dot ${idx === active ? 'is-active' : ''}`}
                onClick={() => setActive(idx)}
              >
                {idx + 1}
              </button>
            ))}
          </div>
          <div className="hero-arrows">
            <button
              type="button"
              className="arrow-btn"
              onClick={() => setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
              aria-label="Previous slide"
            >
              ‹
            </button>
            <button
              type="button"
              className="arrow-btn"
              onClick={() => setActive((prev) => (prev + 1) % HERO_SLIDES.length)}
              aria-label="Next slide"
            >
              ›
            </button>
          </div>
        </div>
      </div>

      <div className="trust-marquee" aria-label="Store highlights">
        <div className="marquee-track">
          {[...HERO_MARQUEE_ITEMS, ...HERO_MARQUEE_ITEMS].map((text, idx) => (
            <span key={idx} className="trust-marquee-item">
              <span className="gold-diamond" aria-hidden="true">
                ◆
              </span>
              {text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
