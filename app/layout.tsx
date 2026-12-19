import type { Metadata, Viewport } from 'next';
import { Shippori_Mincho_B1, Noto_Sans_JP } from 'next/font/google';
import { album } from '@/content/album';
import { assetPath } from '@/lib/assetPath';
import './globals.scss';

const head = Shippori_Mincho_B1({ weight: ['700', '800'], subsets: ['latin'], variable: '--font-head', display: 'swap', preload: false });
const body = Noto_Sans_JP({ weight: ['400', '500', '700'], subsets: ['latin'], variable: '--font-body', display: 'swap', preload: false });

const title = `${album.title}|${album.subtitle}`;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title,
  description: album.summary,
  openGraph: {
    title,
    description: album.summary,
    type: 'website',
    images: [{ url: assetPath('/og-image.jpg'), width: 1200, height: 630, alt: album.title }],
  },
  twitter: { card: 'summary_large_image', title, description: album.summary, images: [assetPath('/og-image.jpg')] },
  icons: { icon: assetPath('/favicon.ico'), apple: assetPath('/apple-icon.png') },
};

export const viewport: Viewport = { themeColor: '#1d3527' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${head.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
