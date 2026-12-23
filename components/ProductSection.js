'use client';

import Link from 'next/link';
import { useStore } from '@/context/StoreContext';

export default function ProductSection({
  id,
  title,
  subtitle,
  products,
  ctaLabel = 'See all',
  ctaHref = '#collections',
  topBanner = null,
}) {
  const { wishlist, toggleWishlist } = useStore();

  return (
    <section id={id} className="section-block">
      <div className="container">
        <div className="section-row-head">
          <div>
            <h2 className="section-heading">{title}</h2>
            {subtitle && <p className="section-sub">{subtitle}</p>}
          </div>
          <a href={ctaHref} className="see-all-link">
            {ctaLabel}
          </a>
        </div>

        {topBanner && (
          <div className="kundan-sage-banner">
            <div className="kundan-copy">
              <span className="hero-white-pill">{topBanner.ribbon}</span>
              <h3>{topBanner.title}</h3>
              <p>{topBanner.subtitle}</p>
            </div>
            <div className="kundan-img">
              <img src={topBanner.image} alt={topBanner.title} loading="lazy" />
            </div>
          </div>
        )}

        <div className="product-grid-cards">
          {products.map((product) => {
            const isSaved = wishlist.includes(product.id);
            return (
              <article key={product.id} className="overview-card">
                <div className="overview-media-wrap">
                  <Link href={`/product/${product.id}`} className="overview-img-link">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="img-primary"
                    />
                    <img
                      src={product.hoverImage || product.image}
                      alt=""
                      loading="lazy"
                      aria-hidden="true"
                      className="img-hover"
                    />
                  </Link>

                  {product.badge && <span className="card-pill-badge">{product.badge}</span>}

                  <button
                    type="button"
                    className={`card-heart-btn ${isSaved ? 'is-saved' : ''}`}
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
                  >
                    {isSaved ? '♥' : '♡'}
                  </button>
                </div>

                <Link href={`/product/${product.id}`} className="overview-meta">
                  <h3 className="overview-title">{product.name}</h3>
                  <div className="overview-rating-row">
                    <span className="star-gold">★</span>
                    <span className="rating-val">{product.rating}</span>
                    <span className="rating-count">({product.reviewCount} reviews)</span>
                  </div>
                  <div className="overview-price-row">
                    <span className="overview-price">₹{product.price.toLocaleString('en-IN')}</span>
                    <span className="overview-mrp">₹{product.mrp.toLocaleString('en-IN')}</span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
