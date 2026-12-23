'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ANNOUNCEMENTS,
  NAV_ITEMS,
  QUICK_TABS,
  TRENDING_SEARCHES,
  ALL_PRODUCTS,
} from '@/data/storefrontData';
import { useStore } from '@/context/StoreContext';

export default function Header({ onOpenMenu, showQuickTabs = true, initialQuery = '' }) {
  const router = useRouter();
  const { cartCount, wishlist, setCartOpen } = useStore();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [annIdx, setAnnIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('All');
  const [query, setQuery] = useState(initialQuery);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchWrapRef = useRef(null);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    const id = setInterval(() => {
      setAnnIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const trimmed = query.trim().toLowerCase();
  const matchedProducts = trimmed
    ? ALL_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.description.toLowerCase().includes(trimmed)
      ).slice(0, 6)
    : [];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setShowSuggestions(false);
    const q = query.trim();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  };

  return (
    <div id="top" className="site-chrome">
      <div className="announcement-bar" role="region" aria-label="Store promotions">
        <div className="container announcement-inner">
          <button
            type="button"
            className="ann-arrow"
            onClick={() => setAnnIdx((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)}
            aria-label="Previous offer"
          >
            ‹
          </button>
          <p className="announcement-text">{ANNOUNCEMENTS[annIdx]}</p>
          <button
            type="button"
            className="ann-arrow"
            onClick={() => setAnnIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length)}
            aria-label="Next offer"
          >
            ›
          </button>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <div className="header-left">
            <button
              type="button"
              className="soft-icon-btn mobile-only"
              onClick={onOpenMenu}
              aria-label="Open menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
            <Link href="/" className="brand-wordmark" aria-label="evora_website home">
              <span className="brand-name">evora</span>
            </Link>
          </div>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className="nav-item-wrap"
                onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link href={item.href} className="nav-link">
                  {item.label}
                </Link>
                {item.children && openDropdown === item.label && (
                  <div className="nav-dropdown">
                    {item.children.map((sub) => (
                      <Link
                        key={sub}
                        href={`/search?q=${encodeURIComponent(sub)}`}
                        className="nav-dropdown-link"
                        onClick={() => setOpenDropdown(null)}
                      >
                        {sub}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="header-actions">
            <Link href="/search" className="soft-icon-btn" aria-label="Wishlist">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z" />
              </svg>
              {wishlist.length > 0 && <span className="forest-badge">{wishlist.length}</span>}
            </Link>

            <button
              type="button"
              className="soft-icon-btn"
              onClick={() => setCartOpen(true)}
              aria-label={`Open bag with ${cartCount} items`}
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {cartCount > 0 && <span className="forest-badge">{cartCount}</span>}
            </button>
          </div>
        </div>

        <div className="container header-search-block" ref={searchWrapRef}>
          <form onSubmit={handleSearchSubmit} className="pill-search-row" role="search">
            <div className="pill-search-input-wrap">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
              <input
                type="search"
                value={query}
                onFocus={() => setShowSuggestions(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                placeholder="Search for jewellery, rings, necklaces, bags..."
                aria-label="Search products"
              />
              {query && (
                <button
                  type="button"
                  className="clear-search-btn"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
            <button type="submit" className="filter-pill-btn" aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 6h16M7 12h10M10 18h4" />
              </svg>
            </button>
          </form>

          {/* Amazon / Flipkart-style Instant Autocomplete Dropdown */}
          {showSuggestions && (
            <div className="search-suggest-panel">
              {trimmed ? (
                matchedProducts.length > 0 ? (
                  <>
                    <div className="suggest-header">
                      <span>Matching Products</span>
                      <button
                        type="button"
                        className="suggest-all-link"
                        onClick={handleSearchSubmit}
                      >
                        See all results for &ldquo;{query.trim()}&rdquo; →
                      </button>
                    </div>
                    <div className="suggest-list">
                      {matchedProducts.map((p) => (
                        <Link
                          key={p.id}
                          href={`/product/${p.id}`}
                          className="suggest-product-row"
                          onClick={() => setShowSuggestions(false)}
                        >
                          <img src={p.image} alt={p.name} className="suggest-thumb" />
                          <div className="suggest-info">
                            <p className="suggest-title">{p.name}</p>
                            <p className="suggest-sub">
                              in <strong>{p.category}</strong> · ★ {p.rating} ({p.reviewCount})
                            </p>
                          </div>
                          <span className="suggest-price">₹{p.price.toLocaleString('en-IN')}</span>
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="suggest-empty">
                    No direct matches for &ldquo;{query.trim()}&rdquo;. Press Enter to browse all
                    filters.
                  </div>
                )
              ) : (
                <div className="suggest-trending">
                  <p className="trending-label">Trending Searches</p>
                  <div className="chip-group">
                    {TRENDING_SEARCHES.map((term) => (
                      <Link
                        key={term}
                        href={`/search?q=${encodeURIComponent(term)}`}
                        className="search-chip"
                        onClick={() => setShowSuggestions(false)}
                      >
                        {term}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {showQuickTabs && (
            <div className="quick-tabs-rail" role="tablist" aria-label="Quick categories">
              {QUICK_TABS.map((tab) => (
                <a
                  key={tab.label}
                  href={tab.href}
                  role="tab"
                  aria-selected={activeTab === tab.label}
                  className={`quick-tab-pill ${activeTab === tab.label ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(tab.label)}
                >
                  {tab.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </header>
    </div>
  );
}

export function MobileMenuDrawer({ open, onClose }) {
  const [expanded, setExpanded] = useState('Shop');
  if (!open) return null;

  return (
    <div className="overlay-backdrop" role="dialog" aria-modal="true" aria-label="Mobile menu">
      <div className="drawer-panel drawer-left">
        <div className="sheet-header">
          <span className="brand-name">evora</span>
          <button type="button" className="soft-icon-btn" onClick={onClose} aria-label="Close menu">
            ✕
          </button>
        </div>
        <div className="drawer-body">
          {NAV_ITEMS.map((item) => (
            <div key={item.label} className="mobile-nav-group">
              <div className="mobile-nav-row">
                <Link href={item.href} className="mobile-nav-link" onClick={onClose}>
                  {item.label}
                </Link>
                {item.children && (
                  <button
                    type="button"
                    className="accordion-toggle"
                    onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                    aria-expanded={expanded === item.label}
                  >
                    {expanded === item.label ? '−' : '+'}
                  </button>
                )}
              </div>
              {item.children && expanded === item.label && (
                <div className="mobile-sublinks">
                  {item.children.map((sub) => (
                    <Link
                      key={sub}
                      href={`/search?q=${encodeURIComponent(sub)}`}
                      onClick={onClose}
                    >
                      {sub}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateQty, subtotal, cartCount } = useStore();
  if (!cartOpen) return null;
  const freeShippingRemaining = Math.max(0, 499 - subtotal);

  return (
    <div className="overlay-backdrop" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div className="drawer-panel drawer-right">
        <div className="sheet-header">
          <strong>Your Bag ({cartCount})</strong>
          <button
            type="button"
            className="soft-icon-btn"
            onClick={() => setCartOpen(false)}
            aria-label="Close bag"
          >
            ✕
          </button>
        </div>

        <div className="shipping-meter">
          {freeShippingRemaining > 0 ? (
            <span>Add ₹{freeShippingRemaining} more for Free Shipping</span>
          ) : (
            <span>You unlocked Free Shipping across India!</span>
          )}
        </div>

        <div className="drawer-body">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <p>Your bag is currently empty.</p>
              <Link
                href="/#bestsellers"
                className="btn-forest-pill"
                onClick={() => setCartOpen(false)}
              >
                Explore Bestsellers
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.key} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-thumb" />
                <div className="cart-item-info">
                  <p className="cart-item-name">{item.name}</p>
                  <p className="cart-item-meta">{item.option}</p>
                  <p className="cart-item-price">₹{item.price.toLocaleString('en-IN')}</p>
                </div>
                <div className="qty-controls">
                  <button type="button" onClick={() => updateQty(item.key, -1)} aria-label="Decrease">
                    −
                  </button>
                  <span>{item.qty}</span>
                  <button type="button" onClick={() => updateQty(item.key, 1)} aria-label="Increase">
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="drawer-footer">
            <div className="cart-subtotal-row">
              <span>Subtotal</span>
              <strong>₹{subtotal.toLocaleString('en-IN')}</strong>
            </div>
            <p className="cart-note">Extra 5% OFF automatically applied on prepaid checkout.</p>
            <Link
              href="/checkout"
              className="btn-forest-pill btn-full"
              onClick={() => setCartOpen(false)}
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
