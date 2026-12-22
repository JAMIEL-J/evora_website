'use client';

import { useState, useEffect } from 'react';
import { ANNOUNCEMENTS, NAV_ITEMS, TRENDING_SEARCHES } from '@/data/storefrontData';

export default function Header({
  cartCount,
  onOpenCart,
  onOpenSearch,
  onOpenMenu,
}) {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [annIdx, setAnnIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setAnnIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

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
              className="icon-btn mobile-only"
              onClick={onOpenMenu}
              aria-label="Open menu"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </button>
            <a href="#top" className="brand-wordmark" aria-label="evora_website home">
              <span className="brand-name">evora®</span>
              <span className="brand-sub">ACCESSORIES</span>
            </a>
          </div>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className="nav-item-wrap"
                onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <a href={item.href} className="nav-link">
                  {item.label}
                  {item.children && (
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  )}
                </a>
                {item.children && openDropdown === item.label && (
                  <div className="nav-dropdown">
                    {item.children.map((sub) => (
                      <a
                        key={sub}
                        href={item.href}
                        className="nav-dropdown-link"
                        onClick={() => setOpenDropdown(null)}
                      >
                        {sub}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="header-actions">
            <a href="#footer" className="icon-btn account-btn" aria-label="Account sign in">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M20 21a8 8 0 1 0-16 0" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span className="bolt-badge" aria-hidden="true">⚡</span>
            </a>

            <button
              type="button"
              className="icon-btn"
              onClick={onOpenSearch}
              aria-label="Search accessories"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
            </button>

            <button
              type="button"
              className="icon-btn cart-btn"
              onClick={onOpenCart}
              aria-label={`Open cart with ${cartCount} items`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
              </svg>
              <span className="badge-count">{cartCount}</span>
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}

export function SearchModal({ open, onClose }) {
  const [query, setQuery] = useState('');
  if (!open) return null;

  return (
    <div className="overlay-backdrop" role="dialog" aria-modal="true" aria-label="Search store">
      <div className="search-sheet">
        <div className="sheet-header">
          <strong>Search Evora</strong>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close search">
            ✕
          </button>
        </div>
        <div className="search-input-row">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search earrings, necklaces, crochet bags..."
            autoFocus
          />
          {query && (
            <button type="button" className="text-btn" onClick={() => setQuery('')}>
              Clear
            </button>
          )}
        </div>
        <div className="trending-wrap">
          <p className="trending-label">Trending Now</p>
          <div className="chip-group">
            {TRENDING_SEARCHES.map((term) => (
              <a
                key={term}
                href="#bestsellers"
                className="search-chip"
                onClick={() => {
                  setQuery(term);
                  onClose();
                }}
              >
                {term}
              </a>
            ))}
          </div>
        </div>
      </div>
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
          <span className="brand-name">evora®</span>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close menu">
            ✕
          </button>
        </div>
        <div className="drawer-body">
          {NAV_ITEMS.map((item) => (
            <div key={item.label} className="mobile-nav-group">
              <div className="mobile-nav-row">
                <a href={item.href} className="mobile-nav-link" onClick={onClose}>
                  {item.label}
                </a>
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
                    <a key={sub} href={item.href} onClick={onClose}>
                      {sub}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="drawer-footer">
          <a href="#footer" className="btn-berry btn-full" onClick={onClose}>
            SIGN IN / CREATE ACCOUNT
          </a>
        </div>
      </div>
    </div>
  );
}

export function CartDrawer({ open, items, onClose, onUpdateQty }) {
  if (!open) return null;
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const freeShippingRemaining = Math.max(0, 499 - subtotal);

  return (
    <div className="overlay-backdrop" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div className="drawer-panel drawer-right">
        <div className="sheet-header">
          <strong>Your Bag ({items.reduce((sum, i) => sum + i.qty, 0)})</strong>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close cart">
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
          {items.length === 0 ? (
            <div className="empty-cart">
              <p>Your bag is currently empty.</p>
              <a href="#bestsellers" className="btn-berry" onClick={onClose}>
                EXPLORE BESTSELLERS
              </a>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-item">
                {item.image && (
                  <img src={item.image} alt={item.name} className="cart-thumb" />
                )}
                <div className="cart-item-info">
                  <p className="cart-item-name">{item.name}</p>
                  <p className="cart-item-price">Rs. {item.price.toLocaleString('en-IN')}.00</p>
                </div>
                <div className="qty-controls">
                  <button type="button" onClick={() => onUpdateQty(item.id, -1)} aria-label="Decrease quantity">
                    −
                  </button>
                  <span>{item.qty}</span>
                  <button type="button" onClick={() => onUpdateQty(item.id, 1)} aria-label="Increase quantity">
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <div className="cart-subtotal-row">
              <span>Subtotal</span>
              <strong>Rs. {subtotal.toLocaleString('en-IN')}.00</strong>
            </div>
            <p className="cart-note">5% additional OFF automatically applied on prepaid orders.</p>
            <button type="button" className="btn-berry btn-full" onClick={onClose}>
              PROCEED TO CHECKOUT
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
