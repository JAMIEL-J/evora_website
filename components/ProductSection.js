'use client';

import { useRef } from 'react';

export default function ProductSection({
  id,
  title,
  subtitle,
  products,
  ctaLabel = 'VIEW ALL',
  ctaHref = '#collections',
  columns = 4,
  staticRow = false,
  topBanner = null,
  onAddToCart,
}) {
  const railRef = useRef(null);

  const scrollRail = (dir) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section id={id} className="section-white">
      <div className="container">
        <div className="section-center-head">
          <h2 className="berry-heading">{title}</h2>
          {subtitle && <p className="section-sub">{subtitle}</p>}
        </div>

        {topBanner && (
          <div className="editorial-feature-banner">
            <img src={topBanner.image} alt={topBanner.title} className="editorial-banner-img" />
            <div className="editorial-banner-scrim" />
            <div className="editorial-banner-copy">
              <p className="editorial-banner-title">{topBanner.title}</p>
              <p className="editorial-banner-sub">{topBanner.subtitle}</p>
            </div>
            {topBanner.ribbon && <span className="corner-ribbon">{topBanner.ribbon}</span>}
          </div>
        )}

        <div className="carousel-wrap">
          {!staticRow && (
            <button
              type="button"
              className="carousel-edge-arrow left desktop-arrow"
              onClick={() => scrollRail(-1)}
              aria-label={`Scroll ${title} left`}
            >
              ‹
            </button>
          )}

          <div
            ref={railRef}
            className={`product-carousel cols-${columns} ${staticRow ? 'is-static' : ''}`}
          >
            {products.map((product) => (
              <article key={product.id} className="discov-card">
                <div className="discov-media">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  {product.badge && <span className="promo-badge">{product.badge}</span>}
                  {product.finishLabel && (
                    <span className="finish-label">{product.finishLabel}</span>
                  )}
                </div>

                <div className="discov-card-body">
                  <h3 className="discov-title" title={product.name}>
                    {product.name}
                  </h3>

                  {product.rating && (
                    <div className="berry-stars" aria-label={`${product.rating} out of 5 stars`}>
                      {'★'.repeat(product.rating)}
                    </div>
                  )}

                  <div className="discov-price-row">
                    <span className="discov-mrp">Rs. {product.mrp.toLocaleString('en-IN')}.00</span>
                    <span className="discov-sale">Rs. {product.price.toLocaleString('en-IN')}.00</span>
                  </div>

                  {product.swatches && (
                    <div className="swatch-row" aria-label="Available finishes">
                      {product.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="swatch-dot"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    className="btn-berry-card"
                    onClick={() => onAddToCart(product)}
                  >
                    {product.cta || 'ADD TO BAG'}
                  </button>
                </div>
              </article>
            ))}
          </div>

          {!staticRow && (
            <button
              type="button"
              className="carousel-edge-arrow right desktop-arrow"
              onClick={() => scrollRail(1)}
              aria-label={`Scroll ${title} right`}
            >
              ›
            </button>
          )}
        </div>

        <div className="underlined-cta-wrap">
          <a href={ctaHref} className="underlined-cta">
            {ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
