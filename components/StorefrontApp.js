'use client';

import { useState } from 'react';
import Header, { MobileMenuDrawer, CartDrawer } from './Header';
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
} from './EditorialSections';
import Footer from './Footer';
import {
  BESTSELLERS,
  DEMI_FINE_PRODUCTS,
  NEW_DROPS,
  SLING_BAGS,
  STYLE_BUNDLES,
  IMG,
} from '@/data/storefrontData';

export default function StorefrontApp() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="page-shell">
      <Header onOpenMenu={() => setMenuOpen(true)} />

      <main>
        <HeroSection />
        <CategoryCirclesSection />

        <ProductSection
          id="bestsellers"
          title="Bestsellers"
          subtitle="Trending styles everyone's loving right now"
          products={BESTSELLERS}
          ctaLabel="See all"
          ctaHref="/search"
        />

        <TrustBadgesSection />

        <ProductSection
          id="demi-fine"
          title="Demi-Fine"
          subtitle="Elevated Everyday Luxe"
          products={DEMI_FINE_PRODUCTS}
          ctaLabel="See all"
          ctaHref="/search?q=Demi-Fine"
        />

        <ShopByVibeSection />
        <GiftCardBanner />
        <TrendingReelsSection />

        <ProductSection
          id="new-drops"
          title="New Drops"
          topBanner={{
            title: 'The Kundan Edit',
            subtitle: 'For Every Festive Moment',
            ribbon: 'New Arrival',
            image: IMG.luxeJewelrySet,
          }}
          products={NEW_DROPS}
          ctaLabel="See all"
          ctaHref="/search?q=New%20Drops"
        />

        <ProductSection
          id="sling-bags"
          title="Sling Bags"
          subtitle="Carry your essentials in style"
          products={SLING_BAGS}
          ctaLabel="See all"
          ctaHref="/search?q=Bags"
        />

        <ProductSection
          id="style-bundles"
          title="Style Bundles"
          subtitle="More style, better savings"
          products={STYLE_BUNDLES}
          ctaLabel="See all"
          ctaHref="/search?q=Bundles"
        />

        <PriceDropSection />
        <BrandStorySection />
        <CustomerLoveSection />
        <CollectionsAndPressSection />
      </main>

      <Footer onOpenMenu={() => setMenuOpen(true)} />
      <MobileMenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
      <CartDrawer />
    </div>
  );
}
