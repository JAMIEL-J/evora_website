'use client';

import { MotifArtwork } from './Icons';

export default function ProductSection({
  id,
  title,
  subtitle,
  products,
  ctaLabel = 'View All',
  ctaHref = '#collections',
  wishlist,
  onToggleWishlist,
  onAddToCart,
}) {
  return (
    <section id={id} className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <h2 className="section-title">{title}</h2>
            {subtitle && <p className="section-subtitle">{subtitle}</p>}
          </div>
          <a href={ctaHref} className="section-link">
            {ctaLabel} →
          </a>
        </div>

        <div className="product-rail">
          {products.map((product) => {
            const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
            const isSaved = wishlist.includes(product.id);

            return (
              <article key={product.id} className="product-card">
                <div className="product-media" style={{ backgroundColor: product.tone }}>
                  <span className="product-tag">{product.tag}</span>
                  <span className="discount-pill">-{discount}%</span>
                  <button
                    type="button"
                    className={`wishlist-btn ${isSaved ? 'is-saved' : ''}`}
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    {isSaved ? '♥' : '♡'}
                  </button>
                  <div className="product-art">
                    <MotifArtwork motif={product.motif} size={68} />
                  </div>
                </div>

                <div className="product-body">
                  <h3 className="product-name">{product.name}</h3>
                  <div className="price-row">
                    <span className="price-current">Rs. {product.price.toLocaleString('en-IN')}.00</span>
                    <span className="price-mrp">Rs. {product.mrp.toLocaleString('en-IN')}.00</span>
                  </div>
                  <button
                    type="button"
                    className="btn-add-cart"
                    onClick={() => onAddToCart(product)}
                  >
                    Add to Bag
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="section-footer-cta">
          <a href={ctaHref} className="btn btn-outline">
            {ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
