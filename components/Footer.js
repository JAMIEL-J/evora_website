'use client';

import { useState } from 'react';
import { FOOTER_COLUMNS, FOOTER_ACCORDIONS } from '@/data/storefrontData';
import { TrustIcon } from './Icons';

export default function Footer({ cartCount, onOpenCart, onOpenMenu }) {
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

      <footer id="footer" className="cream-footer">
        <div className="container footer-five-cols">
          <div className="footer-brand-col">
            <div className="brand-wordmark">
              <span className="brand-name">evora®</span>
              <span className="brand-sub">ACCESSORIES</span>
            </div>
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
              <a href="#footer" className="footer-underline">
                WhatsApp Us
              </a>
            </div>
            <div className="berry-socials">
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
                    <a href="#bestsellers">{link}</a>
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
              <button type="submit" className="btn-charcoal-submit">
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
                            <a href="#collections">{l}</a>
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
            <span>Maestro</span>
            <span>AMEX</span>
            <span>UPI</span>
            <span>Apple Pay</span>
          </div>
        </div>
      </div>

      <a
        href="#footer"
        className="whatsapp-fab"
        aria-label="Chat on WhatsApp"
        title="WhatsApp Support"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.82 13.97c-.24.69-1.42 1.32-1.95 1.4-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.17 1.41z" />
        </svg>
      </a>

      <nav className="mobile-bottom-nav mobile-only" aria-label="Quick mobile navigation">
        <a href="#top" className="bottom-nav-item">
          <span aria-hidden="true">⌂</span>
          <span>Home</span>
        </a>
        <button type="button" className="bottom-nav-item" onClick={onOpenMenu}>
          <span aria-hidden="true">⊞</span>
          <span>Category</span>
        </button>
        <a href="#new-drops" className="bottom-nav-item">
          <span aria-hidden="true">✦</span>
          <span>New</span>
        </a>
        <a href="#bestsellers" className="bottom-nav-item">
          <span aria-hidden="true">♡</span>
          <span>Best</span>
        </a>
        <button type="button" className="bottom-nav-item" onClick={onOpenCart}>
          <span aria-hidden="true">🛍</span>
          <span>Bag ({cartCount})</span>
        </button>
      </nav>
    </>
  );
}
