'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStore } from '@/context/StoreContext';
import { ALL_PRODUCTS } from '@/data/storefrontData';
import { CartDrawer } from './Header';

export default function ProductDetailView({ product }) {
  const router = useRouter();
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const [activeImg, setActiveImg] = useState(0);
  const [selectedOption, setSelectedOption] = useState(product.options?.[0] || 'Standard');
  const [expandedDesc, setExpandedDesc] = useState(false);

  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const isSaved = wishlist.includes(product.id);
  const related = ALL_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleBuyNow = () => {
    addToCart(product, selectedOption, false);
    router.push('/checkout');
  };

  return (
    <div className="pdp-page">
      <header className="pdp-topbar">
        <div className="container pdp-topbar-inner">
          <Link href="/" className="soft-icon-btn" aria-label="Back to home">
            ←
          </Link>
          <span className="pdp-topbar-title">Product Details</span>
          <div className="pdp-topbar-actions">
            <button
              type="button"
              className={`soft-icon-btn ${isSaved ? 'is-saved' : ''}`}
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
            >
              {isSaved ? '♥' : '♡'}
            </button>
            <Link href="/checkout" className="soft-icon-btn" aria-label="Go to checkout">
              🛍
            </Link>
          </div>
        </div>
      </header>

      <main className="container pdp-grid">
        <div className="pdp-gallery-col">
          <div className="pdp-main-photo">
            <img src={gallery[activeImg]} alt={product.name} />
            <div className="pdp-vertical-dots" role="tablist" aria-label="Product photos">
              {gallery.map((src, idx) => (
                <button
                  key={src + idx}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeImg}
                  className={`pdp-v-dot ${idx === activeImg ? 'is-active' : ''}`}
                  onClick={() => setActiveImg(idx)}
                  aria-label={`Photo ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="pdp-thumb-strip">
            {gallery.map((src, idx) => (
              <button
                key={src + idx}
                type="button"
                className={`pdp-thumb-btn ${idx === activeImg ? 'is-active' : ''}`}
                onClick={() => setActiveImg(idx)}
              >
                <img src={src} alt={`${product.name} view ${idx + 1}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="pdp-sheet-col">
          <div className="pdp-meta-top">
            <span className="pdp-season-label">{product.badge || 'New Season'}</span>
            <div className="overview-rating-row">
              <span className="star-gold">★</span>
              <span className="rating-val">{product.rating}</span>
              <span className="rating-count">({product.reviewCount} reviews)</span>
            </div>
          </div>

          <div className="pdp-title-price">
            <h1 className="pdp-title">{product.name}</h1>
            <div className="pdp-price-stack">
              <span className="overview-mrp">₹{product.mrp.toLocaleString('en-IN')}</span>
              <strong className="pdp-sale-price">₹{product.price.toLocaleString('en-IN')}</strong>
            </div>
          </div>

          {product.options?.length > 0 && (
            <div className="pdp-options-block">
              <p className="pdp-label">Select Option</p>
              <div className="pdp-option-pills">
                {product.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className={`option-circle-pill ${selectedOption === opt ? 'is-active' : ''}`}
                    onClick={() => setSelectedOption(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pdp-desc-block">
            <p className="pdp-label">Description:</p>
            <p className="pdp-desc-text">
              {product.description}{' '}
              {!expandedDesc && (
                <button
                  type="button"
                  className="read-more-btn"
                  onClick={() => setExpandedDesc(true)}
                >
                  Read More
                </button>
              )}
            </p>
            {expandedDesc && (
              <p className="pdp-desc-extra">
                Includes Evora anti-tarnish care pouch, 7-day easy returns, and complimentary
                shipping on orders above ₹499. Extra 5% OFF automatically applied on prepaid
                checkout.
              </p>
            )}
          </div>

          {/* Add to Bag & Buy Now ONLY shown on Product Details view */}
          <div className="pdp-action-bar">
            <button
              type="button"
              className="btn-soft-bag"
              onClick={() => addToCart(product, selectedOption, true)}
            >
              Add to Bag
            </button>
            <button type="button" className="btn-forest-buy" onClick={handleBuyNow}>
              Buy Now
            </button>
          </div>
        </div>
      </main>

      <section className="container pdp-related">
        <div className="section-row-head">
          <h2 className="section-heading">You May Also Like</h2>
          <Link href="/#bestsellers" className="see-all-link">
            See all
          </Link>
        </div>
        <div className="product-grid-cards">
          {related.map((item) => (
            <article key={item.id} className="overview-card">
              <div className="overview-media-wrap">
                <Link href={`/product/${item.id}`} className="overview-img-link">
                  <img src={item.image} alt={item.name} className="img-primary" loading="lazy" />
                  <img
                    src={item.hoverImage || item.image}
                    alt=""
                    aria-hidden="true"
                    className="img-hover"
                    loading="lazy"
                  />
                </Link>
              </div>
              <Link href={`/product/${item.id}`} className="overview-meta">
                <h3 className="overview-title">{item.name}</h3>
                <div className="overview-rating-row">
                  <span className="star-gold">★</span>
                  <span className="rating-val">{item.rating}</span>
                  <span className="rating-count">({item.reviewCount} reviews)</span>
                </div>
                <div className="overview-price-row">
                  <span className="overview-price">₹{item.price.toLocaleString('en-IN')}</span>
                  <span className="overview-mrp">₹{item.mrp.toLocaleString('en-IN')}</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <CartDrawer />
    </div>
  );
}
