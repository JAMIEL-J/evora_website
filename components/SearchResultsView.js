'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ALL_PRODUCTS, TRENDING_SEARCHES } from '@/data/storefrontData';
import { useStore } from '@/context/StoreContext';
import Header, { MobileMenuDrawer, CartDrawer } from './Header';
import Footer from './Footer';

const CATEGORIES = ['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Demi-Fine', 'Bags', 'New Drops', 'Bundles'];

export default function SearchResultsView() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const { wishlist, toggleWishlist } = useStore();

  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState('all');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState('list');

  const results = useMemo(() => {
    const q = initialQ.trim().toLowerCase();
    let list = ALL_PRODUCTS.filter((p) => {
      const matchesQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.badge && p.badge.toLowerCase().includes(q));

      const matchesCat =
        selectedCategory === 'All' ||
        p.category.toLowerCase() === selectedCategory.toLowerCase();

      const matchesPrice =
        priceRange === 'all' ||
        (priceRange === 'under500' && p.price < 500) ||
        (priceRange === '500to1000' && p.price >= 500 && p.price <= 1000) ||
        (priceRange === 'over1000' && p.price > 1000);

      const matchesRating = p.rating >= minRating;

      return matchesQ && matchesCat && matchesPrice && matchesRating;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    } else if (sortBy === 'discount') {
      list = [...list].sort(
        (a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp
      );
    }

    return list;
  }, [initialQ, selectedCategory, priceRange, minRating, sortBy]);

  return (
    <div className="page-shell">
      <Header
        onOpenMenu={() => setMenuOpen(true)}
        showQuickTabs={false}
        initialQuery={initialQ}
      />

      <main className="container search-results-page">
        <div className="search-top-meta">
          <div>
            <p className="search-breadcrumb">
              <Link href="/">Home</Link> / <span>Search Results</span>
            </p>
            <h1 className="search-heading">
              {initialQ ? (
                <>
                  Showing {results.length} {results.length === 1 ? 'result' : 'results'} for{' '}
                  <span>&ldquo;{initialQ}&rdquo;</span>
                </>
              ) : (
                <>All Products ({results.length})</>
              )}
            </h1>
          </div>

          <div className="search-sort-controls">
            <label htmlFor="sort-select" className="sort-label">
              Sort by:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="relevance">Relevance</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
              <option value="discount">Biggest Discount</option>
            </select>

            <div className="view-toggle" role="group" aria-label="View layout">
              <button
                type="button"
                className={viewMode === 'list' ? 'is-active' : ''}
                onClick={() => setViewMode('list')}
              >
                List
              </button>
              <button
                type="button"
                className={viewMode === 'grid' ? 'is-active' : ''}
                onClick={() => setViewMode('grid')}
              >
                Grid
              </button>
            </div>
          </div>
        </div>

        <div className="search-layout-grid">
          {/* Amazon / Flipkart-style Left Filters */}
          <aside className="search-filters-panel">
            <div className="filter-group">
              <h3>Category</h3>
              <div className="filter-pills-wrap">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`filter-chip ${selectedCategory === cat ? 'is-active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h3>Price</h3>
              <div className="filter-radio-list">
                {[
                  { id: 'all', label: 'All Prices' },
                  { id: 'under500', label: 'Under ₹500' },
                  { id: '500to1000', label: '₹500 – ₹1,000' },
                  { id: 'over1000', label: 'Over ₹1,000' },
                ].map((opt) => (
                  <label key={opt.id} className="filter-radio-row">
                    <input
                      type="radio"
                      name="price"
                      checked={priceRange === opt.id}
                      onChange={() => setPriceRange(opt.id)}
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h3>Customer Rating</h3>
              <div className="filter-radio-list">
                {[
                  { val: 0, label: 'All Ratings' },
                  { val: 4.8, label: '4.8 ★ & above' },
                  { val: 4.9, label: '4.9 ★ & above' },
                ].map((r) => (
                  <label key={r.val} className="filter-radio-row">
                    <input
                      type="radio"
                      name="rating"
                      checked={minRating === r.val}
                      onChange={() => setMinRating(r.val)}
                    />
                    <span>{r.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="clear-filters-btn"
              onClick={() => {
                setSelectedCategory('All');
                setPriceRange('all');
                setMinRating(0);
                setSortBy('relevance');
              }}
            >
              Reset All Filters
            </button>
          </aside>

          {/* Amazon / Flipkart-style Product Results */}
          <div className="search-results-col">
            {results.length === 0 ? (
              <div className="search-empty-state">
                <h2>No matching products found</h2>
                <p>Try clearing filters or searching for one of these popular styles:</p>
                <div className="chip-group">
                  {TRENDING_SEARCHES.map((term) => (
                    <Link
                      key={term}
                      href={`/search?q=${encodeURIComponent(term)}`}
                      className="search-chip"
                    >
                      {term}
                    </Link>
                  ))}
                </div>
              </div>
            ) : viewMode === 'list' ? (
              <div className="amazon-list-stack">
                {results.map((product) => {
                  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
                  const isSaved = wishlist.includes(product.id);
                  return (
                    <article key={product.id} className="amazon-result-card">
                      <div className="amazon-img-box">
                        <Link href={`/product/${product.id}`} className="overview-img-link">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="img-primary"
                            loading="lazy"
                          />
                          <img
                            src={product.hoverImage || product.image}
                            alt=""
                            aria-hidden="true"
                            className="img-hover"
                            loading="lazy"
                          />
                        </Link>
                        {product.badge && <span className="card-pill-badge">{product.badge}</span>}
                        <button
                          type="button"
                          className={`card-heart-btn ${isSaved ? 'is-saved' : ''}`}
                          onClick={() => toggleWishlist(product.id)}
                          aria-label="Toggle wishlist"
                        >
                          {isSaved ? '♥' : '♡'}
                        </button>
                      </div>

                      <Link href={`/product/${product.id}`} className="amazon-card-details">
                        <span className="amazon-cat-tag">{product.category}</span>
                        <h2 className="amazon-card-title">{product.name}</h2>

                        <div className="amazon-rating-line">
                          <span className="flipkart-rating-pill">
                            {product.rating} ★
                          </span>
                          <span className="rating-count">
                            {product.reviewCount} ratings &amp; reviews
                          </span>
                        </div>

                        <p className="amazon-card-desc">{product.description}</p>

                        <div className="amazon-price-line">
                          <strong className="amazon-sale-price">
                            ₹{product.price.toLocaleString('en-IN')}
                          </strong>
                          <span className="overview-mrp">
                            ₹{product.mrp.toLocaleString('en-IN')}
                          </span>
                          <span className="amazon-discount">{discount}% off</span>
                        </div>

                        <p className="amazon-delivery-note">
                          Free delivery above ₹499 · 7-day easy returns · Tap to view &amp; buy
                        </p>
                      </Link>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="product-grid-cards">
                {results.map((product) => {
                  const isSaved = wishlist.includes(product.id);
                  return (
                    <article key={product.id} className="overview-card">
                      <div className="overview-media-wrap">
                        <Link href={`/product/${product.id}`} className="overview-img-link">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="img-primary"
                            loading="lazy"
                          />
                          <img
                            src={product.hoverImage || product.image}
                            alt=""
                            aria-hidden="true"
                            className="img-hover"
                            loading="lazy"
                          />
                        </Link>
                        {product.badge && <span className="card-pill-badge">{product.badge}</span>}
                        <button
                          type="button"
                          className={`card-heart-btn ${isSaved ? 'is-saved' : ''}`}
                          onClick={() => toggleWishlist(product.id)}
                          aria-label="Toggle wishlist"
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
            )}
          </div>
        </div>
      </main>

      <Footer onOpenMenu={() => setMenuOpen(true)} />
      <MobileMenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
      <CartDrawer />
    </div>
  );
}
