'use client';

import { useState } from 'react';
import Header, { SearchModal, MobileMenuDrawer, CartDrawer } from './Header';
import HeroSection from './HeroSection';
import ProductSection from './ProductSection';
import {
  CategoryCirclesSection,
  TrustBadgesSection,
  ShopByVibeSection,
  GiftCardBanner,
  TrendingReelsSection,
  PriceDropSection,
  BrandStorySection,
  CustomerLoveSection,
  CollectionsAndPressSection,
  LookModal,
} from './EditorialSections';
import Footer from './Footer';
import {
  BESTSELLERS,
  DEMI_FINE_PRODUCTS,
  NEW_DROPS,
  SLING_BAGS,
  STYLE_BUNDLES,
} from '@/data/storefrontData';

export default function StorefrontApp() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedLook, setSelectedLook] = useState(null);

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleToggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="page-shell">
      <Header
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenMenu={() => setMenuOpen(true)}
      />

      <main>
        <HeroSection />
        <CategoryCirclesSection />

        <ProductSection
          id="bestsellers"
          title="BESTSELLERS"
          subtitle="Trending styles everyone's adding to cart"
          products={BESTSELLERS}
          ctaLabel="View All"
          ctaHref="#collections"
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
        />

        <TrustBadgesSection />

        <ProductSection
          id="demi-fine"
          title="DEMI-FINE"
          subtitle="Elevated Everyday Luxe"
          products={DEMI_FINE_PRODUCTS}
          ctaLabel="Explore Collection"
          ctaHref="#collections"
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
        />

        <ShopByVibeSection onSelectLook={setSelectedLook} />
        <GiftCardBanner />
        <TrendingReelsSection onAddToCart={handleAddToCart} />

        <ProductSection
          id="new-drops"
          title="NEW DROPS"
          subtitle="Fresh kundan, ghungroo & festive arrivals"
          products={NEW_DROPS}
          ctaLabel="View All"
          ctaHref="#collections"
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
        />

        <ProductSection
          id="sling-bags"
          title="SLING BAGS"
          subtitle="Carry your essentials in style"
          products={SLING_BAGS}
          ctaLabel="Shop Now"
          ctaHref="#collections"
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
        />

        <ProductSection
          id="style-bundles"
          title="STYLE BUNDLES"
          subtitle="More style, better savings"
          products={STYLE_BUNDLES}
          ctaLabel="Shop Bundles"
          ctaHref="#price-drop"
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
        />

        <PriceDropSection />
        <BrandStorySection />
        <CustomerLoveSection />
        <CollectionsAndPressSection />
      </main>

      <Footer
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenMenu={() => setMenuOpen(true)}
      />

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <MobileMenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
      />
      <LookModal
        look={selectedLook}
        onClose={() => setSelectedLook(null)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
