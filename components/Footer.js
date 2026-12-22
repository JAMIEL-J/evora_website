'use client';

import { useState } from 'react';
import { FOOTER_GROUPS } from '@/data/storefrontData';

export default function Footer({ cartCount, wishlistCount, onOpenCart, onOpenMenu }) {
  const [openGroup, setOpenGroup] = useState('QUICK LINKS');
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
      <footer id="footer" className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <span className="brand-name light">EVORA</span>
              <p className="footer-tagline">Stay Stylish, Stay You!</p>
              <p className="footer-desc">
                Curated for modern women who embrace confidence, elegance, and effortless style
                every day. #EvoraYourStyle
              </p>
              <div className="footer-contact">
                <p>evora_website · Fashion Accessories India</p>
                <p>hello@evorawebsite.com</p>
                <p>WhatsApp Support · Mon–Sat, 10 AM – 7 PM</p>
              </div>
              <div className="social-row">
                <a href="#top" aria-label="Instagram">
                  IG
                </a>
                <a href="#top" aria-label="Facebook">
                  FB
                </a>
                <a href="#top" aria-label="YouTube">
                  YT
                </a>
              </div>
            </div>

            <div className="footer-newsletter">
              <h3>Newsletter Sign Up</h3>
              <p>Sign up for exclusive updates, new arrivals &amp; insider-only discounts.</p>
              <form onSubmit={handleSubmit} className="newsletter-form">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  aria-label="Email address"
                />
                <button type="submit" className="btn btn-gold">
                  Submit
                </button>
              </form>
              {subscribed && <p className="subscribe-success">Thanks for subscribing!</p>}
            </div>
          </div>

          <div className="footer-links-grid">
            {FOOTER_GROUPS.map((group) => {
              const isOpen = openGroup === group.title;
              return (
                <div key={group.title} className="footer-col">
                  <button
                    type="button"
                    className="footer-col-trigger"
                    onClick={() => setOpenGroup(isOpen ? null : group.title)}
                    aria-expanded={isOpen}
                  >
                    <span>{group.title}</span>
                    <span className="mobile-only">{isOpen ? '−' : '+'}</span>
                  </button>
                  <ul className={`footer-link-list ${isOpen ? 'is-open' : ''}`}>
                    {group.links.map((link) => (
                      <li key={link}>
                        <a href="#bestsellers">{link}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="footer-bottom">
            <p>© 2026, All Rights Reserved, evora_website.</p>
            <div className="payment-pills" aria-label="Accepted payment methods">
              <span>UPI</span>
              <span>Visa</span>
              <span>Mastercard</span>
              <span>RuPay</span>
              <span>COD</span>
            </div>
          </div>
        </div>
      </footer>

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
          <span>Saved {wishlistCount > 0 ? `(${wishlistCount})` : ''}</span>
        </a>
        <button type="button" className="bottom-nav-item" onClick={onOpenCart}>
          <span aria-hidden="true">🛍</span>
          <span>Bag ({cartCount})</span>
        </button>
      </nav>
    </>
  );
}
