'use client';

import { useState, useRef } from 'react';
import {
  CATEGORY_CIRCLES,
  TRUST_BADGES,
  SHOP_BY_VIBE,
  TRENDING_REELS,
  PRICE_DROP_TIERS,
  BRAND_PILLARS,
  CUSTOMER_REVIEWS,
  COLLECTIONS_CAROUSEL,
  MEDIA_COVERAGE,
  STOCK_IMAGES,
} from '@/data/storefrontData';
import { TrustIcon } from './Icons';

export function CategoryCirclesSection() {
  return (
    <section id="categories" className="mobile-categories-section mobile-only" aria-label="Shop by category">
      <div className="container">
        <div className="category-rail">
          {CATEGORY_CIRCLES.map((cat) => (
            <a key={cat.name} href={cat.href} className="category-circle-item">
              <div className="category-ring">
                <img src={cat.image} alt={cat.name} loading="lazy" />
              </div>
              <span className="category-label">{cat.name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustBadgesSection() {
  return (
    <section className="berry-trust-band" aria-label="Shopping benefits">
      <div className="container">
        <div className="trust-pill-frame">
          {TRUST_BADGES.map((item) => (
            <div key={item.title} className="trust-item">
              <div className="trust-icon-box">
                <TrustIcon icon={item.icon} />
              </div>
              <div>
                <p className="trust-title">{item.title}</p>
                <p className="trust-sub">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ShopByVibeSection({ onSelectLook }) {
  const railRef = useRef(null);

  return (
    <section id="shop-by-vibe" className="section-white">
      <div className="container">
        <div className="section-center-head">
          <h2 className="berry-heading">SHOP BY VIBE</h2>
          <p className="section-sub">Your Mood. Your Style. Your Evora.</p>
        </div>

        <div className="carousel-wrap">
          <button
            type="button"
            className="carousel-edge-arrow left desktop-arrow"
            onClick={() => railRef.current?.scrollBy({ left: -340, behavior: 'smooth' })}
            aria-label="Previous look"
          >
            ‹
          </button>

          <div ref={railRef} className="vibe-carousel">
            {SHOP_BY_VIBE.map((look) => (
              <article
                key={look.id}
                className="vibe-look-card"
                onClick={() => onSelectLook(look)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onSelectLook(look)}
              >
                <div className="vibe-photo-wrap">
                  <img src={look.image} alt={look.title} loading="lazy" />
                  <div className="vibe-photo-scrim" />
                  <div className="vibe-photo-text">
                    <h3>{look.title}</h3>
                    <p>{look.subtitle}</p>
                  </div>
                </div>

                <div className="vibe-thumbs-row">
                  {look.products.map((prod) => (
                    <div key={prod.name} className="vibe-thumb">
                      <img src={prod.image} alt={prod.name} loading="lazy" />
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            className="carousel-edge-arrow right desktop-arrow"
            onClick={() => railRef.current?.scrollBy({ left: 340, behavior: 'smooth' })}
            aria-label="Next look"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

export function GiftCardBanner() {
  return (
    <section className="section-white">
      <div className="container">
        <div className="gift-cream-banner">
          <div className="gift-left">
            <div className="gift-brand-lockup">
              <span className="brand-name">evora™</span>
              <span className="brand-sub">ACCESSORIES</span>
            </div>
            <p className="gift-eyebrow">— THE PERFECT —</p>
            <h2 className="gift-big-title">GIFT CARD</h2>
            <p className="gift-tagline">GIVE THE GIFT OF DISCOVERY.</p>
            <p className="gift-body">
              Let them pick their favourite demi-fine pieces, crochet bags, or festive jhumkas with
              an instant Evora digital gift card.
            </p>

            <div className="gift-occasions">
              <span>BIRTHDAYS</span>
              <span>FESTIVALS</span>
              <span>SPECIAL MOMENTS</span>
              <span>FOR EVERY STYLE</span>
            </div>

            <a href="#style-bundles" className="btn-berry-pill">
              SHOP GIFT CARD →
            </a>
          </div>

          <div className="gift-right">
            <div className="gift-photo-frame">
              <img src={STOCK_IMAGES.braceletGiftBox} alt="Evora luxury gift card and box" loading="lazy" />
              <div className="gift-card-overlay">
                <span>evora™</span>
                <small>GIFT CARD · ₹500 – ₹5,000</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrendingReelsSection({ onAddToCart }) {
  const [activeIdx, setActiveIdx] = useState(2);

  return (
    <section id="whats-trending" className="section-white">
      <div className="container">
        <div className="section-center-head">
          <h2 className="berry-heading title-case">What&apos;s Trending</h2>
          <p className="section-sub">Styles everyone&apos;s obsessed with right now</p>
        </div>

        <div className="carousel-wrap">
          <button
            type="button"
            className="carousel-edge-arrow left desktop-arrow"
            onClick={() => setActiveIdx((prev) => (prev - 1 + TRENDING_REELS.length) % TRENDING_REELS.length)}
            aria-label="Previous reel"
          >
            ‹
          </button>

          <div className="reels-stage">
            {TRENDING_REELS.map((reel, idx) => {
              const isCenter = idx === activeIdx;
              return (
                <article
                  key={reel.id}
                  className={`reel-photo-card ${isCenter ? 'is-center' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  <img src={reel.image} alt={reel.productName} className="reel-bg-img" loading="lazy" />
                  <div className="reel-gradient" />
                  <span className="reel-play-badge" aria-hidden="true">▶</span>

                  <div className="reel-bottom-overlay">
                    <img src={reel.thumb} alt="" className="reel-mini-thumb" />
                    <div className="reel-meta">
                      <p className="reel-title">{reel.productName}</p>
                      <div className="reel-prices">
                        <span className="reel-mrp">Rs. {reel.mrp}.00</span>
                        <span className="reel-sale">Rs. {reel.price}.00</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="reel-quick-add"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart({
                          id: reel.id,
                          name: reel.productName,
                          price: reel.price,
                          mrp: reel.mrp,
                          image: reel.thumb,
                        });
                      }}
                      aria-label={`Add ${reel.productName} to bag`}
                    >
                      +
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className="carousel-edge-arrow right desktop-arrow"
            onClick={() => setActiveIdx((prev) => (prev + 1) % TRENDING_REELS.length)}
            aria-label="Next reel"
          >
            ›
          </button>
        </div>

        <div className="pagination-dots">
          {TRENDING_REELS.map((r, idx) => (
            <button
              key={r.id}
              type="button"
              className={`page-dot ${idx === activeIdx ? 'is-black' : ''}`}
              onClick={() => setActiveIdx(idx)}
              aria-label={`View reel ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function PriceDropSection() {
  return (
    <section id="price-drop" className="section-white">
      <div className="container">
        <div className="section-center-head">
          <h2 className="berry-heading">PRICE DROP CORNER</h2>
          <p className="section-sub">Best deals, handpicked for you</p>
        </div>

        <div className="price-drop-row">
          {PRICE_DROP_TIERS.map((tier) => (
            <a key={tier.price} href={tier.href} className="price-tier-card">
              <span className="tier-under">{tier.label}</span>
              <strong className="tier-price">{tier.price}</strong>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BrandStorySection() {
  return (
    <section id="brand-story" className="section-white">
      <div className="container">
        <div className="section-center-head">
          <h2 className="berry-heading">ACCESSORIES THAT ACTUALLY FEEL LIKE YOU</h2>
          <p className="section-sub">
            Style-forward pieces designed to elevate everyday outfits effortlessly
          </p>
        </div>

        <div className="pillars-row">
          {BRAND_PILLARS.map((pillar) => (
            <div key={pillar.title} className="pillar-box">
              <div className="pillar-circle-icon">
                <TrustIcon icon={pillar.icon} />
              </div>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CustomerLoveSection() {
  const railRef = useRef(null);

  return (
    <section id="reviews" className="section-white">
      <div className="container">
        <div className="section-center-head">
          <h2 className="berry-heading">4.9 ★ EVORA CUSTOMER LOVE</h2>
          <p className="section-sub">
            Trusted by modern women across India for premium accessories.
          </p>
        </div>

        <div className="carousel-wrap">
          <button
            type="button"
            className="carousel-edge-arrow left desktop-arrow"
            onClick={() => railRef.current?.scrollBy({ left: -320, behavior: 'smooth' })}
            aria-label="Previous reviews"
          >
            ‹
          </button>

          <div ref={railRef} className="reviews-carousel">
            {CUSTOMER_REVIEWS.map((rev) => (
              <article key={rev.name} className="review-photo-card">
                <div className="review-header">
                  <div className="review-initial">{rev.name.charAt(0)}</div>
                  <div>
                    <p className="review-author">{rev.name}</p>
                    <div className="gold-stars" aria-label={`${rev.rating} out of 5 stars`}>
                      {'★'.repeat(rev.rating)}
                    </div>
                  </div>
                </div>

                <div className="review-img-wrap">
                  <img src={rev.photo} alt={rev.item} loading="lazy" />
                </div>

                <p className="review-text">{rev.quote}</p>
                <a href="#reviews" className="verified-link">
                  Verified Review »
                </a>
              </article>
            ))}
          </div>

          <button
            type="button"
            className="carousel-edge-arrow right desktop-arrow"
            onClick={() => railRef.current?.scrollBy({ left: 320, behavior: 'smooth' })}
            aria-label="Next reviews"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

export function CollectionsAndPressSection() {
  const colRef = useRef(null);
  const [pressIdx, setPressIdx] = useState(0);

  return (
    <>
      <section id="collections" className="section-white">
        <div className="container">
          <div className="section-center-head">
            <h2 className="berry-heading">COLLECTIONS</h2>
          </div>

          <div className="carousel-wrap">
            <button
              type="button"
              className="carousel-edge-arrow left desktop-arrow"
              onClick={() => colRef.current?.scrollBy({ left: -460, behavior: 'smooth' })}
              aria-label="Previous collections"
            >
              ‹
            </button>

            <div ref={colRef} className="collections-carousel">
              {COLLECTIONS_CAROUSEL.map((col) => (
                <a key={col.name} href="#bestsellers" className="collection-banner-card">
                  <img src={col.image} alt={col.name} loading="lazy" />
                  <div className="collection-banner-scrim" />
                  <div className="collection-banner-content">
                    <h3>{col.name}</h3>
                    <p>{col.tagline}</p>
                    <span
                      className="collection-pill-btn"
                      style={{ backgroundColor: col.pillTone, color: col.pillText }}
                    >
                      SHOP NOW
                    </span>
                  </div>
                </a>
              ))}
            </div>

            <button
              type="button"
              className="carousel-edge-arrow right desktop-arrow"
              onClick={() => colRef.current?.scrollBy({ left: 460, behavior: 'smooth' })}
              aria-label="Next collections"
            >
              ›
            </button>
          </div>
        </div>
      </section>

      <section className="press-grey-band" aria-label="Featured media coverage">
        <div className="container">
          <div className="section-center-head">
            <span className="press-eyebrow">FEATURED IN — MEDIA COVERAGE</span>
            <h2 className="berry-heading">THEY&apos;VE TALKED ABOUT US</h2>
          </div>

          <div className="press-carousel-wrap">
            <button
              type="button"
              className="press-arrow desktop-arrow"
              onClick={() => setPressIdx((p) => (p - 1 + MEDIA_COVERAGE.length) % MEDIA_COVERAGE.length)}
              aria-label="Previous media item"
            >
              ‹
            </button>

            <div className="press-grid">
              {MEDIA_COVERAGE.slice(0, 4).map((item) => (
                <div key={item.outlet} className="press-col">
                  <div className="press-logo-card">
                    <span>{item.outlet}</span>
                  </div>
                  <p className="press-caption">{item.headline}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="press-arrow desktop-arrow"
              onClick={() => setPressIdx((p) => (p + 1) % MEDIA_COVERAGE.length)}
              aria-label="Next media item"
            >
              ›
            </button>
          </div>

          <div className="pagination-dots">
            {MEDIA_COVERAGE.map((m, idx) => (
              <button
                key={m.outlet}
                type="button"
                className={`page-dot pink ${idx === pressIdx ? 'is-berry' : ''}`}
                onClick={() => setPressIdx(idx)}
                aria-label={`Press slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-white">
        <div className="container dpiit-wrap">
          <span className="dpiit-eyebrow">GOVERNMENT RECOGNITION</span>
          <h2 className="dpiit-heading">Recognised by DPIIT</h2>

          <div className="dpiit-cert-card">
            <span className="cert-accent top-left" aria-hidden="true" />
            <span className="cert-accent bottom-right" aria-hidden="true" />
            <div className="cert-inner">
              <strong className="cert-title">DPIIT #startupindia</strong>
              <span className="cert-divider" aria-hidden="true">|</span>
              <span className="cert-no">CERTIFICATE NO: DIPP215861</span>
            </div>
          </div>

          <p className="dpiit-desc">
            Recognised as a DPIIT startup under the Government of India initiative. This recognition
            reflects structured growth, commitment to quality, and our vision of building a trusted
            Indian accessories brand.
          </p>
        </div>
      </section>
    </>
  );
}

export function LookModal({ look, onClose, onAddToCart }) {
  if (!look) return null;

  return (
    <div className="overlay-backdrop" role="dialog" aria-modal="true" aria-label="Shop the look">
      <div className="search-sheet">
        <div className="sheet-header">
          <strong>Shop the Look — {look.title}</strong>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            ✕
          </button>
        </div>
        <p className="section-sub" style={{ marginBottom: '12px', textAlign: 'left' }}>
          {look.subtitle}
        </p>
        <div>
          {look.products.map((p, idx) => (
            <div key={p.name} className="cart-item">
              <img src={p.image} alt={p.name} className="cart-thumb" />
              <div className="cart-item-info">
                <p className="cart-item-name">{p.name}</p>
                <p className="cart-item-price">Rs. {p.price.toLocaleString('en-IN')}.00</p>
              </div>
              <button
                type="button"
                className="btn-berry-sm"
                onClick={() =>
                  onAddToCart({
                    id: `${look.id}-${idx}`,
                    name: p.name,
                    price: p.price,
                    mrp: Math.round(p.price * 1.8),
                    image: p.image,
                  })
                }
              >
                ADD
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
