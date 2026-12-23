'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';

export default function CheckoutPage() {
  const { cart, subtotal, updateQty, clearCart } = useStore();
  const [paymentMethod, setPaymentMethod] = useState('prepaid');
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(null);
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    pincode: '',
  });

  const shipping = subtotal >= 499 || subtotal === 0 ? 0 : 79;
  const prepaidDiscount = paymentMethod === 'prepaid' ? Math.round(subtotal * 0.05) : 0;
  const couponDiscount = couponApplied && subtotal >= 1499 ? Math.round(subtotal * 0.15) : 0;
  const grandTotal = Math.max(0, subtotal - prepaidDiscount - couponDiscount + shipping);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (coupon.trim().toUpperCase() === 'EVORA15') {
      setCouponApplied(true);
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const orderId = `EVR-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderPlaced({ id: orderId, total: grandTotal, name: form.fullName || 'Customer' });
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="checkout-page">
        <header className="pdp-topbar">
          <div className="container pdp-topbar-inner">
            <Link href="/" className="soft-icon-btn" aria-label="Home">
              ←
            </Link>
            <span className="pdp-topbar-title">Order Confirmed</span>
            <span style={{ width: 40 }} />
          </div>
        </header>
        <main className="container checkout-confirm-wrap">
          <div className="confirm-card">
            <div className="confirm-check">✓</div>
            <h1>Thank you, {orderPlaced.name}!</h1>
            <p>
              Your Evora order <strong>{orderPlaced.id}</strong> is confirmed for{' '}
              <strong>₹{orderPlaced.total.toLocaleString('en-IN')}</strong>.
            </p>
            <Link href="/" className="btn-forest-pill">
              Continue Shopping
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <header className="pdp-topbar">
        <div className="container pdp-topbar-inner">
          <Link href="/" className="soft-icon-btn" aria-label="Back to store">
            ←
          </Link>
          <span className="pdp-topbar-title">Checkout</span>
          <span style={{ width: 40 }} />
        </div>
      </header>

      <main className="container checkout-grid">
        {cart.length === 0 ? (
          <div className="confirm-card">
            <h2>Your bag is empty</h2>
            <p>Add a product from any Product Details page to continue to checkout.</p>
            <Link href="/" className="btn-forest-pill">
              Browse Accessories
            </Link>
          </div>
        ) : (
          <>
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="checkout-form-col">
              <div className="checkout-card">
                <h2>Delivery Details</h2>
                <div className="form-grid">
                  <input
                    required
                    placeholder="Full Name"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                  <input
                    required
                    placeholder="Pincode"
                    value={form.pincode}
                    onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                  />
                  <input
                    required
                    className="span-2"
                    placeholder="Street Address, House / Flat No."
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                  />
                  <input
                    required
                    className="span-2"
                    placeholder="City & State"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                  />
                </div>
              </div>

              <div className="checkout-card">
                <h2>Payment Method</h2>
                <div className="payment-choice-list">
                  <label className={`pay-choice ${paymentMethod === 'prepaid' ? 'is-active' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'prepaid'}
                      onChange={() => setPaymentMethod('prepaid')}
                    />
                    <div>
                      <strong>UPI / Card / Netbanking</strong>
                      <p>Instant extra 5% OFF on prepaid orders</p>
                    </div>
                  </label>

                  <label className={`pay-choice ${paymentMethod === 'cod' ? 'is-active' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                    />
                    <div>
                      <strong>Cash on Delivery (COD)</strong>
                      <p>Pay in cash or UPI at your doorstep</p>
                    </div>
                  </label>
                </div>
              </div>
            </form>

            <aside className="checkout-summary-col">
              <div className="checkout-card">
                <h2>Order Summary</h2>
                <div className="summary-items">
                  {cart.map((item) => (
                    <div key={item.key} className="cart-item">
                      <img src={item.image} alt={item.name} className="cart-thumb" />
                      <div className="cart-item-info">
                        <p className="cart-item-name">{item.name}</p>
                        <p className="cart-item-meta">{item.option}</p>
                        <p className="cart-item-price">₹{item.price.toLocaleString('en-IN')}</p>
                      </div>
                      <div className="qty-controls">
                        <button type="button" onClick={() => updateQty(item.key, -1)}>
                          −
                        </button>
                        <span>{item.qty}</span>
                        <button type="button" onClick={() => updateQty(item.key, 1)}>
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleApplyCoupon} className="coupon-row">
                  <input
                    placeholder="Promo code (try EVORA15)"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                  />
                  <button type="submit" className="btn-soft-bag">
                    Apply
                  </button>
                </form>

                <div className="summary-lines">
                  <div>
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  {prepaidDiscount > 0 && (
                    <div className="discount-line">
                      <span>Prepaid 5% OFF</span>
                      <span>−₹{prepaidDiscount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  {couponDiscount > 0 && (
                    <div className="discount-line">
                      <span>EVORA15 (15% OFF)</span>
                      <span>−₹{couponDiscount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div>
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                  </div>
                  <div className="summary-total">
                    <strong>Total</strong>
                    <strong>₹{grandTotal.toLocaleString('en-IN')}</strong>
                  </div>
                </div>

                <button type="submit" form="checkout-form" className="btn-forest-buy btn-full">
                  Place Order · ₹{grandTotal.toLocaleString('en-IN')}
                </button>
              </div>
            </aside>
          </>
        )}
      </main>
    </div>
  );
}
