import { Plus_Jakarta_Sans } from 'next/font/google';
import { StoreProvider } from '@/context/StoreContext';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata = {
  title: 'evora_website — Modern Fashion Accessories & Jewellery',
  description:
    'Shop anti-tarnish demi-fine jewellery, handbags, sling bags, and curated accessories online in India.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FFFFFF',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
