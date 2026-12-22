'use client';

import { useState } from 'react';
import { ANNOUNCEMENTS, NAV_ITEMS, TRENDING_SEARCHES } from '@/data/storefrontData';

export default function Header({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenSearch,
  onOpenMenu,
}) {
  const [openDropdown, setOpenDropdown] = useState(null);

  return (
    <div id="top" className="site-chrome">
      <div className="announcement-bar" role="region" aria-label="Store promotions">
        <div className="marquee-track">
          {[...ANNOUNCEMENTS, ...ANNOUNCEMENTS].map((item, idx) => (
            <span key={idx} className="announcement-item">
              <span className="announcement-dot" aria-hidden="true">
                ✦
              </span>
              {item}
            </span>
          ))}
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
              <span className="brand-name">EVORA</span>
              <span className="brand-sub">evora_website</span>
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
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
            <button
              type="button"
              className="icon-btn"
              onClick={onOpenSearch}
              aria-label="Search accessories"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
            </button>

            <a href="#footer" className="icon-btn desktop-only" aria-label="Sign in">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
                <path d="M20 21a8 8 0 1 0-16 0" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </a>

            <button
              type="button"
              className="icon-btn cart-btn"
              onClick={onOpenCart}
              aria-label={`Open cart with ${cartCount} items`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span className="badge-count">{cartCount}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mobile-search-strip mobile-only">
        <div className="container">
          <button type="button" className="mobile-search-trigger" onClick={onOpenSearch}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
            <span>Search jewellery, crochet bags, demi-fine...</span>
            {wishlistCount > 0 && <span className="pill-mini">{wishlistCount} saved</span>}
          </button>
        </div>
      </div>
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
          <span className="brand-name">EVORA</span>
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
          <a href="#footer" className="btn btn-primary btn-full" onClick={onClose}>
            Sign In / Create Account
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
              <a href="#bestsellers" className="btn btn-primary" onClick={onClose}>
                Explore Bestsellers
              </a>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-item">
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
            <p className="cart-note">Extra 5% OFF automatically applied on prepaid orders.</p>
            <button type="button" className="btn btn-primary btn-full" onClick={onClose}>
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
