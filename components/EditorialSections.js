'use client';

import Link from 'next/link';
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
  IMG,
  getProductById,
} from '@/data/storefrontData';
import { TrustIcon } from './Icons';

export function CategoryCirclesSection() {
  return (
    <section id="categories" className="section-compact" aria-label="Category">
      <div className="container">
        <div className="section-row-head compact">
          <h2 className="section-heading">Category</h2>
          <Link href="/search" className="see-all-link">
            See all
          </Link>
        </div>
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
    <section className="section-compact" aria-label="Shopping benefits">
      <div className="container">
        <div className="trust-sage-card">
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

export function ShopByVibeSection() {
  return (
    <section id="shop-by-vibe" className="section-block">
      <div className="container">
        <div className="section-row-head">
          <div>
            <h2 className="section-heading">Shop by Vibe</h2>
            <p className="section-sub">Your Mood. Your Style. Your Evora.</p>
          </div>
          <Link href="/search" className="see-all-link">
            See all
          </Link>
        </div>

        <div className="linear-four-grid">
          {SHOP_BY_VIBE.map((look) => {
            const lookProducts = look.productIds.map((pid) => getProductById(pid));
            return (
              <article key={look.id} className="vibe-look-card">
                <Link href={`/product/${lookProducts[0].id}`} className="vibe-photo-wrap">
                  <img src={look.image} alt={look.title} loading="lazy" />
                  <div className="vibe-photo-scrim" />
                  <div className="vibe-photo-text">
                    <h3>{look.title}</h3>
                    <p>{look.subtitle}</p>
                  </div>
                </Link>

                <div className="vibe-thumbs-strip">
                  {lookProducts.map((prod) => (
                    <Link
                      key={prod.id}
                      href={`/product/${prod.id}`}
                      className="vibe-thumb"
                      title={prod.name}
                    >
                      <img src={prod.image} alt={prod.name} loading="lazy" />
                    </Link>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function GiftCardBanner() {
  return (
    <section className="section-compact">
      <div className="container">
        <div className="gift-sage-banner">
          <div className="gift-left">
            <span className="hero-white-pill">The Perfect Gift</span>
            <h2 className="gift-big-title">Evora Gift Card</h2>
            <p className="gift-body">
              Give the gift of discovery — instant digital delivery for birthdays, festivals, and
              everyday celebrations.
            </p>
            <div className="gift-occasions">
              <span>Birthdays</span>
              <span>Festivals</span>
              <span>Special Moments</span>
              <span>Every Style</span>
            </div>
            <Link href="/search?q=Bundles" className="btn-forest-pill">
              Shop Gift Card
            </Link>
          </div>

          <div className="gift-photo-frame">
            <img src={IMG.goldDiamondBracelet} alt="Evora digital gift card" loading="lazy" />
            <div className="gift-card-overlay">
              <span>evora</span>
              <small>E-GIFT CARD · ₹500 – ₹5,000</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrendingReelsSection() {
  return (
    <section id="whats-trending" className="section-block">
      <div className="container">
        <div className="section-row-head">
          <div>
            <h2 className="section-heading">What&apos;s Trending</h2>
            <p className="section-sub">Styles everyone&apos;s obsessed with right now</p>
          </div>
          <Link href="/search" className="see-all-link">
            See all
          </Link>
        </div>

        <div className="reels-linear-grid">
          {TRENDING_REELS.map((reel) => {
            const product = getProductById(reel.productId);
            return (
              <Link
                key={reel.id}
                href={`/product/${product.id}`}
                className="reel-photo-card"
              >
                <img src={reel.image} alt={product.name} className="reel-bg-img" loading="lazy" />
                <div className="reel-gradient" />
                <span className="reel-play-badge" aria-hidden="true">
                  ▶
                </span>

                <div className="reel-bottom-overlay">
                  <img src={product.image} alt="" className="reel-mini-thumb" />
                  <div className="reel-meta">
                    <p className="reel-title">{product.name}</p>
                    <div className="reel-prices">
                      <span className="reel-sale">₹{product.price}</span>
                      <span className="reel-mrp">₹{product.mrp}</span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function PriceDropSection() {
  return (
    <section id="price-drop" className="section-block">
      <div className="container">
        <div className="section-row-head">
          <div>
            <h2 className="section-heading">Price Drop Corner</h2>
            <p className="section-sub">Best deals, handpicked for you</p>
          </div>
        </div>

        <div className="price-drop-row">
          {PRICE_DROP_TIERS.map((tier) => (
            <Link key={tier.price} href="/search" className="price-tier-card">
              <span className="tier-under">{tier.label}</span>
              <strong className="tier-price">{tier.price}</strong>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BrandStorySection() {
  return (
    <section id="brand-story" className="section-block">
      <div className="container">
        <div className="section-row-head">
          <div>
            <h2 className="section-heading">Accessories That Actually Feel Like You</h2>
            <p className="section-sub">
              Style-forward pieces designed to elevate everyday outfits effortlessly
            </p>
          </div>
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
  return (
    <section id="reviews" className="section-block">
      <div className="container">
        <div className="section-row-head">
          <div>
            <h2 className="section-heading">4.9 ★ Evora Customer Love</h2>
            <p className="section-sub">Trusted by modern women across India for premium accessories.</p>
          </div>
        </div>

        <div className="linear-four-grid">
          {CUSTOMER_REVIEWS.slice(0, 4).map((rev) => (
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
              <span className="verified-link">Verified Review »</span>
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
      <section id="collections" className="section-block">
        <div className="container">
          <div className="section-row-head">
            <h2 className="section-heading">Collections</h2>
            <Link href="/search" className="see-all-link">
              See all
            </Link>
          </div>

          <div className="linear-four-grid">
            {COLLECTIONS_CAROUSEL.map((col) => (
              <Link
                key={col.name}
                href={`/search?q=${encodeURIComponent(col.name.split(' ')[0])}`}
                className="collection-banner-card"
              >
                <img src={col.image} alt={col.name} loading="lazy" />
                <div className="collection-banner-scrim" />
                <div className="collection-banner-content">
                  <h3>{col.name}</h3>
                  <p>{col.tagline}</p>
                  <span className="hero-white-pill">Shop Now</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="press-soft-band" aria-label="Featured media coverage">
        <div className="container">
          <div className="section-center-head">
            <span className="press-eyebrow">FEATURED IN — MEDIA COVERAGE</span>
            <h2 className="section-heading">They&apos;ve Talked About Us</h2>
          </div>

          <div className="press-grid">
            {MEDIA_COVERAGE.map((item) => (
              <div key={item.outlet} className="press-col">
                <div className="press-logo-card">
                  <span>{item.outlet}</span>
                </div>
                <p className="press-caption">{item.headline}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container dpiit-wrap">
          <span className="press-eyebrow">GOVERNMENT RECOGNITION</span>
          <h2 className="section-heading">Recognised by DPIIT</h2>

          <div className="dpiit-cert-card">
            <strong className="cert-title">DPIIT #startupindia</strong>
            <span className="cert-divider" aria-hidden="true">
              |
            </span>
            <span className="cert-no">CERTIFICATE NO: DIPP215861</span>
          </div>

          <p className="dpiit-desc">
            Recognised as a DPIIT startup under the Government of India initiative — reflecting
            structured growth, commitment to quality, and a trusted Indian accessories brand.
          </p>
        </div>
      </section>
    </>
  );
}
