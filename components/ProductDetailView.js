'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStore } from '@/context/StoreContext';
import { ALL_PRODUCTS } from '@/data/storefrontData';
import { CartDrawer } from './Header';

export default function ProductDetailView({ product }) {
  const router = useRouter();
  const { addToCart, cartCount, setCartOpen, wishlist, toggleWishlist } = useStore();
  const [activeImg, setActiveImg] = useState(0);
  const [selectedOption, setSelectedOption] = useState(product.options?.[0] || 'Standard');
  const [expandedDesc, setExpandedDesc] = useState(false);
  const scrollerRef = useRef(null);

  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const isSaved = wishlist.includes(product.id);
  const related = ALL_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const scrollToSlide = (idx) => {
    const clamped = Math.max(0, Math.min(idx, gallery.length - 1));
    setActiveImg(clamped);
    const el = scrollerRef.current;
    if (el) {
      el.scrollTo({
        left: clamped * el.clientWidth,
        behavior: 'smooth',
      });
    }
  };

  const handleTrackScroll = () => {
    const el = scrollerRef.current;
    if (!el || !el.clientWidth) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== activeImg && idx >= 0 && idx < gallery.length) {
      setActiveImg(idx);
    }
  };

  useEffect(() => {
    const onResize = () => {
      const el = scrollerRef.current;
      if (el) {
        el.scrollTo({ left: activeImg * el.clientWidth, behavior: 'auto' });
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeImg]);

  const handleBuyNow = () => {
    addToCart(product, selectedOption, false);
    router.push('/checkout');
  };

  const handleShare = async () => {
    if (typeof window === 'undefined') return;
    const shareData = {
      title: product.name,
      text: `${product.name} — ₹${product.price.toLocaleString('en-IN')} on evora_website`,
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // user cancelled share
      }
    } else if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(window.location.href);
      } catch {
        // ignore clipboard error
      }
    }
  };

  return (
    <div className="pdp-page">
      {/* Desktop Topbar (Non-Sticky) */}
      <header className="pdp-topbar pdp-desktop-topbar">
        <div className="container pdp-topbar-inner">
          <Link href="/" className="soft-icon-btn" aria-label="Back to home">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5" />
              <path d="M12 19l-7-7 7-7" />
            </svg>
          </Link>
          <span className="pdp-topbar-title">Product Details</span>
          <div className="pdp-topbar-actions">
            <button
              type="button"
              className={`soft-icon-btn ${isSaved ? 'is-saved' : ''}`}
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
              </svg>
            </button>
            <button
              type="button"
              className="soft-icon-btn"
              onClick={handleShare}
              aria-label="Share product"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
              </svg>
            </button>
            <button
              type="button"
              className="soft-icon-btn"
              onClick={() => setCartOpen(true)}
              aria-label="Open shopping bag"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {cartCount > 0 && <span className="badge-dot">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>

      <main className="pdp-main-wrap">
        <div className="pdp-grid">
          {/* Gallery Column with Full-Bleed Mobile Overlay Header & Scroll-Snap Scroller */}
          <div className="pdp-gallery-col">
            <div className="pdp-main-photo">
              {/* Mobile Overlay Topbar matching reference design */}
              <div className="pdp-mobile-overlay-bar">
                <Link href="/" className="pdp-float-btn" aria-label="Back to home">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5" />
                    <path d="M12 19l-7-7 7-7" />
                  </svg>
                </Link>
                <span className="pdp-overlay-title">Product Details</span>
                <div className="pdp-overlay-right">
                  <button
                    type="button"
                    className={`pdp-float-btn ${isSaved ? 'is-saved' : ''}`}
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                  >
                    <svg width="19" height="19" viewBox="0 0 24 24" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="pdp-float-btn"
                    onClick={handleShare}
                    aria-label="Share product"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Swipeable / Scrollable Image Carousel */}
              <div
                ref={scrollerRef}
                className="pdp-carousel-track"
                onScroll={handleTrackScroll}
                aria-label="Product image gallery"
              >
                {gallery.map((src, idx) => (
                  <div key={src + idx} className="pdp-carousel-slide">
                    <img src={src} alt={`${product.name} — view ${idx + 1}`} />
                  </div>
                ))}
              </div>

              {/* Prev / Next Scroller Arrows */}
              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    className="pdp-slide-arrow pdp-slide-prev"
                    onClick={() => scrollToSlide(activeImg === 0 ? gallery.length - 1 : activeImg - 1)}
                    aria-label="Previous image"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="pdp-slide-arrow pdp-slide-next"
                    onClick={() => scrollToSlide((activeImg + 1) % gallery.length)}
                    aria-label="Next image"
                  >
                    ›
                  </button>
                </>
              )}

              {/* Right-Side Vertical Pill & Dot Indicator */}
              <div className="pdp-vertical-dots" role="tablist" aria-label="Product photos">
                {gallery.map((src, idx) => (
                  <button
                    key={src + idx}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeImg}
                    className={`pdp-v-dot ${idx === activeImg ? 'is-active' : ''}`}
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Photo ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Thumbnail Strip (Scrollable on mobile, clean row on desktop) */}
            {gallery.length > 1 && (
              <div className="pdp-thumb-strip">
                {gallery.map((src, idx) => (
                  <button
                    key={src + idx}
                    type="button"
                    className={`pdp-thumb-btn ${idx === activeImg ? 'is-active' : ''}`}
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Select view ${idx + 1}`}
                  >
                    <img src={src} alt={`${product.name} thumbnail ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Rounded White Details Sheet (Overlaps hero photo on mobile like reference) */}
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
                <button
                  type="button"
                  className="read-more-btn"
                  onClick={() => setExpandedDesc((v) => !v)}
                >
                  {expandedDesc ? 'Show Less' : 'Read More'}
                </button>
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
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                <span>Add to Bag</span>
              </button>
              <button type="button" className="btn-forest-buy" onClick={handleBuyNow}>
                <span>Buy Now</span>
              </button>
            </div>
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
