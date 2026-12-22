'use client';

import { useState } from 'react';
import {
  CATEGORY_CIRCLES,
  TRUST_BADGES,
  SHOP_BY_VIBE,
  TRENDING_REELS,
  PRICE_DROP_DEALS,
  BRAND_PILLARS,
  CUSTOMER_REVIEWS,
  COLLECTIONS_GRID,
  MEDIA_COVERAGE,
} from '@/data/storefrontData';
import { MotifArtwork, TrustIcon } from './Icons';

export function CategoryCirclesSection() {
  return (
    <section id="categories" className="section-compact" aria-label="Shop by category">
      <div className="container">
        <div className="category-rail">
          {CATEGORY_CIRCLES.map((cat) => (
            <a key={cat.name} href={cat.href} className="category-circle-item">
              <div className="category-ring" style={{ backgroundColor: cat.tone }}>
                <MotifArtwork motif={cat.motif} size={36} />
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
    <section className="trust-strip-section" aria-label="Shopping benefits">
      <div className="container">
        <div className="trust-grid">
          {TRUST_BADGES.map((item) => (
            <div key={item.title} className="trust-card">
              <div className="trust-icon">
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
  return (
    <section id="shop-by-vibe" className="section-block section-tinted">
      <div className="container">
        <div className="section-head center-mobile">
          <div>
            <h2 className="section-title">SHOP BY VIBE</h2>
            <p className="section-subtitle">Your Mood. Your Style. Your Evora.</p>
          </div>
        </div>

        <div className="vibe-rail">
          {SHOP_BY_VIBE.map((look) => (
            <article key={look.id} className="vibe-card">
              <div className="vibe-visual" style={{ backgroundColor: look.tone }}>
                <MotifArtwork motif={look.motif} size={78} />
                <span className="vibe-count">{look.products.length} Pieces</span>
              </div>
              <div className="vibe-content">
                <h3>{look.title}</h3>
                <p>{look.subtitle}</p>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => onSelectLook(look)}>
                  Shop the Look
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GiftCardBanner() {
  return (
    <section className="section-compact">
      <div className="container">
        <div className="gift-banner">
          <div className="gift-copy">
            <span className="hero-badge">INSTANT DIGITAL DELIVERY</span>
            <h2>Evora Gift Card</h2>
            <p>
              Not sure which piece they’ll love most? Let them pick their favourite jewellery, crochet
              bags, or demi-fine staples.
            </p>
            <a href="#style-bundles" className="btn btn-primary">
              Send a Gift Card
            </a>
          </div>
          <div className="gift-visual" aria-hidden="true">
            <div className="gift-card-mock">
              <span className="gift-brand">EVORA</span>
              <span className="gift-caption">E-GIFT CARD · ₹500 – ₹5,000</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrendingReelsSection({ onAddToCart }) {
  return (
    <section id="whats-trending" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <h2 className="section-title">WHAT&apos;S TRENDING</h2>
            <p className="section-subtitle">Styles everyone&apos;s obsessed with right now</p>
          </div>
        </div>

        <div className="reels-rail">
          {TRENDING_REELS.map((reel) => (
            <article key={reel.id} className="reel-card" style={{ backgroundColor: reel.tone }}>
              <div className="reel-top">
                <span className="reel-pill">▶ {reel.views}</span>
                <span className="reel-label">{reel.label}</span>
              </div>
              <div className="reel-center" aria-hidden="true">
                <MotifArtwork motif={reel.motif} size={74} stroke={reel.accent} />
              </div>
              <div className="reel-footer">
                <p className="reel-product">{reel.productName}</p>
                <div className="reel-price-row">
                  <span>Rs. {reel.price}.00</span>
                  <span className="reel-mrp">Rs. {reel.mrp}.00</span>
                </div>
                <button
                  type="button"
                  className="btn-reel-shop"
                  onClick={() =>
                    onAddToCart({
                      id: reel.id,
                      name: reel.productName,
                      price: reel.price,
                      mrp: reel.mrp,
                    })
                  }
                >
                  Shop Now
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PriceDropSection() {
  return (
    <section id="price-drop" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <h2 className="section-title">PRICE DROP CORNER</h2>
            <p className="section-subtitle">Best deals, handpicked for you</p>
          </div>
        </div>

        <div className="deals-grid">
          {PRICE_DROP_DEALS.map((deal) => (
            <a key={deal.title} href={deal.href} className={`deal-card deal-${deal.tone}`}>
              <span className="deal-eyebrow">{deal.eyebrow}</span>
              <h3 className="deal-title">{deal.title}</h3>
              <p className="deal-detail">{deal.detail}</p>
              <span className="deal-cta">{deal.cta} →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BrandStorySection() {
  return (
    <section id="brand-story" className="section-block section-tinted">
      <div className="container">
        <div className="section-head center-all">
          <h2 className="section-title">ACCESSORIES THAT ACTUALLY FEEL LIKE YOU</h2>
          <p className="section-subtitle">
            Style-forward pieces designed to elevate everyday outfits effortlessly
          </p>
        </div>

        <div className="pillars-grid">
          {BRAND_PILLARS.map((pillar, idx) => (
            <div key={pillar.title} className="pillar-card">
              <span className="pillar-index">0{idx + 1}</span>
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
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(CUSTOMER_REVIEWS.length / 2);

  return (
    <section id="reviews" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <h2 className="section-title">4.9 ★ EVORA CUSTOMER LOVE</h2>
            <p className="section-subtitle">
              Trusted by modern women across India for premium accessories.
            </p>
          </div>
          <div className="hero-arrows">
            <button
              type="button"
              className="arrow-btn dark"
              onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
              aria-label="Previous reviews"
            >
              ‹
            </button>
            <button
              type="button"
              className="arrow-btn dark"
              onClick={() => setPage((p) => (p + 1) % totalPages)}
              aria-label="Next reviews"
            >
              ›
            </button>
          </div>
        </div>

        <div className="reviews-rail">
          {CUSTOMER_REVIEWS.map((rev) => (
            <article key={rev.name} className="review-card">
              <div className="review-top">
                <div className="review-avatar">{rev.name.charAt(0)}</div>
                <div>
                  <p className="review-name">{rev.name}</p>
                  <p className="review-item">{rev.item}</p>
                </div>
                <span className="verified-badge">Verified</span>
              </div>
              <div className="review-stars" aria-label={`${rev.rating} out of 5 stars`}>
                {'★'.repeat(rev.rating)}
              </div>
              <p className="review-quote">&ldquo;{rev.quote}&rdquo;</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CollectionsAndPressSection() {
  return (
    <>
      <section id="collections" className="section-block section-tinted">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">COLLECTIONS</h2>
              <p className="section-subtitle">Curated aesthetics for every occasion</p>
            </div>
          </div>

          <div className="collections-grid">
            {COLLECTIONS_GRID.map((col) => (
              <a
                key={col.name}
                href="#bestsellers"
                className="collection-tile"
                style={{ backgroundColor: col.tone }}
              >
                <MotifArtwork motif={col.motif} size={50} />
                <div>
                  <h3>{col.name}</h3>
                  <span>{col.count}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block" aria-label="Featured media coverage">
        <div className="container">
          <div className="section-head center-all">
            <span className="hero-eyebrow dark">FEATURED IN — MEDIA COVERAGE</span>
            <h2 className="section-title">THEY&apos;VE TALKED ABOUT US</h2>
          </div>

          <div className="press-rail">
            {MEDIA_COVERAGE.map((item) => (
              <article key={item.headline} className="press-card">
                <span className="press-outlet">{item.outlet}</span>
                <p className="press-headline">{item.headline}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-compact">
        <div className="container">
          <div className="dpiit-card">
            <div>
              <span className="hero-badge">GOVERNMENT RECOGNITION</span>
              <h2>DPIIT Recognised Startup</h2>
              <p>
                Recognised under the Government of India initiative — reflecting structured growth,
                commitment to quality, and our vision of building a trusted Indian accessories brand.
              </p>
            </div>
            <div className="dpiit-pills">
              <span>Fast Shipping</span>
              <span>Secure Checkout</span>
              <span>COD Available</span>
            </div>
          </div>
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
        <p className="section-subtitle" style={{ marginBottom: '1rem' }}>
          {look.subtitle}
        </p>
        <div className="look-products-list">
          {look.products.map((p, idx) => (
            <div key={p.name} className="cart-item">
              <div className="cart-item-info">
                <p className="cart-item-name">{p.name}</p>
                <p className="cart-item-price">Rs. {p.price.toLocaleString('en-IN')}.00</p>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() =>
                  onAddToCart({
                    id: `${look.id}-${idx}`,
                    name: p.name,
                    price: p.price,
                    mrp: Math.round(p.price * 1.8),
                  })
                }
              >
                Add
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
