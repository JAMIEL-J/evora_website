'use client';

import { useState, useEffect } from 'react';
import { HERO_SLIDES, HERO_MARQUEE_ITEMS } from '@/data/storefrontData';

export default function HeroSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[active];

  return (
    <section className="hero-section" aria-label="Featured sale banner">
      <div className="hero-collage">
        <div className="hero-photo-grid">
          <div className="hero-col-img">
            <img src={slide.leftImage} alt="Crochet & fashion bags" />
          </div>
          <div className="hero-col-img">
            <img src={slide.centerImage} alt="Trending women's jewellery" />
          </div>
          <div className="hero-col-img">
            <img src={slide.rightImage} alt="Structured bags and accessories" />
          </div>
        </div>

        <div className="hero-polaroid hero-polaroid-left" aria-hidden="true">
          <img src={slide.polaroidLeft} alt="" />
        </div>
        <div className="hero-polaroid hero-polaroid-right" aria-hidden="true">
          <img src={slide.polaroidRight} alt="" />
        </div>

        <div className="hero-center-overlay">
          <span className="hero-overlay-top">{slide.bannerTop}</span>
          <h1 className="hero-overlay-main">{slide.bannerMain}</h1>
          <span className="hero-overlay-sub">{slide.bannerSub}</span>
          <strong className="hero-overlay-big">{slide.bannerBig}</strong>
          <a href={slide.href} className="hero-pill-cta">
            {slide.cta}
          </a>
        </div>

        <button
          type="button"
          className="carousel-edge-arrow left"
          onClick={() => setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
          aria-label="Previous hero slide"
        >
          ‹
        </button>
        <button
          type="button"
          className="carousel-edge-arrow right"
          onClick={() => setActive((prev) => (prev + 1) % HERO_SLIDES.length)}
          aria-label="Next hero slide"
        >
          ›
        </button>

        <div className="hero-dots-bar" role="tablist" aria-label="Hero slides">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={idx === active}
              aria-label={`Slide ${idx + 1}`}
              className={`dot-pip ${idx === active ? 'is-active' : ''}`}
              onClick={() => setActive(idx)}
            />
          ))}
        </div>
      </div>

      <div className="berry-marquee" aria-label="Store highlights">
        <div className="marquee-track">
          {[...HERO_MARQUEE_ITEMS, ...HERO_MARQUEE_ITEMS].map((text, idx) => (
            <span key={idx} className="berry-marquee-item">
              <span aria-hidden="true">✦</span>
              {text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
