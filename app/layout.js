import './globals.css';

export const metadata = {
  title: 'evora_website',
  description: 'evora_website powered by Next.js and deployed on Cloudflare Pages.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
