'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FOOTER_COLUMNS, FOOTER_ACCORDIONS } from '@/data/storefrontData';
import { TrustIcon } from './Icons';
import { useStore } from '@/context/StoreContext';

export default function Footer({ onOpenMenu }) {
  const { cartCount, setCartOpen } = useStore();
  const [openAcc, setOpenAcc] = useState(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      <div className="prefooter-strip">
        <div className="container prefooter-grid">
          <div className="prefooter-item">
            <span className="prefooter-icon">
              <TrustIcon icon="truck" />
            </span>
            <strong>Fast Shipping</strong>
          </div>
          <div className="prefooter-item bordered">
            <span className="prefooter-icon">
              <TrustIcon icon="shield" />
            </span>
            <strong>Secure Checkout</strong>
          </div>
          <div className="prefooter-item">
            <span className="prefooter-icon">
              <TrustIcon icon="cash" />
            </span>
            <strong>COD Available</strong>
          </div>
        </div>
      </div>

      <footer id="footer" className="sage-footer">
        <div className="container footer-five-cols">
          <div className="footer-brand-col">
            <span className="brand-name">evora</span>
            <p className="footer-tagline">Stay Stylish, Stay You!</p>
            <p className="footer-desc">
              Curated for modern women who embrace confidence, elegance, and effortless style every
              day. #EvoraYourStyle
            </p>
            <div className="footer-contact">
              <p>evora_website Accessories</p>
              <a href="mailto:hello@evorawebsite.com" className="footer-underline">
                hello@evorawebsite.com
              </a>
            </div>
            <div className="forest-socials">
              <a href="#top" aria-label="Instagram">IG</a>
              <a href="#top" aria-label="Facebook">FB</a>
              <a href="#top" aria-label="YouTube">YT</a>
              <a href="#top" aria-label="LinkedIn">IN</a>
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="footer-list-col">
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link}>
                    <Link href="/#bestsellers">{link}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer-newsletter-col">
            <h4>NEWSLETTER SIGN UP</h4>
            <p className="footer-desc">
              Sign up for exclusive updates, new arrivals &amp; insider-only discounts.
            </p>
            <form onSubmit={handleSubmit} className="footer-form">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="enter your email address"
                aria-label="Email address"
              />
              <button type="submit" className="btn-forest-submit">
                SUBMIT
              </button>
            </form>
            {subscribed && <p className="subscribe-ok">Thanks for subscribing!</p>}

            <div className="footer-accordions">
              {FOOTER_ACCORDIONS.map((acc) => {
                const isOpen = openAcc === acc.title;
                return (
                  <div key={acc.title} className="footer-acc-item">
                    <button
                      type="button"
                      className="footer-acc-btn"
                      onClick={() => setOpenAcc(isOpen ? null : acc.title)}
                      aria-expanded={isOpen}
                    >
                      <span>{acc.title}</span>
                      <span>{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && (
                      <ul className="footer-acc-links">
                        {acc.links.map((l) => (
                          <li key={l}>
                            <Link href="/#collections">{l}</Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </footer>

      <div className="copyright-bar">
        <div className="container copyright-inner">
          <p>© 2026, All Rights Reserved, evora_website.</p>
          <div className="payment-badges" aria-label="Payment methods">
            <span>VISA</span>
            <span>Mastercard</span>
            <span>UPI</span>
            <span>RuPay</span>
            <span>COD</span>
          </div>
        </div>
      </div>

      {/* Floating Pill Bottom Navigation Dock matching reference UI */}
      <nav className="floating-bottom-dock mobile-only" aria-label="Mobile navigation">
        <Link href="/" className="dock-btn is-active" aria-label="Home">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" />
          </svg>
        </Link>
        <Link href="/#bestsellers" className="dock-btn" aria-label="Wishlist">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z" />
          </svg>
        </Link>
        <button
          type="button"
          className="dock-btn"
          onClick={() => setCartOpen(true)}
          aria-label={`Bag (${cartCount})`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <path d="M3 6h18" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          {cartCount > 0 && <span className="dock-dot">{cartCount}</span>}
        </button>
        <button type="button" className="dock-btn" onClick={onOpenMenu} aria-label="Menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M20 21a8 8 0 1 0-16 0" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </button>
      </nav>
    </>
  );
}
