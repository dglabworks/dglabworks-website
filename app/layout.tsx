import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://dglabworks.com'),
  title: 'DGLabWorks — Independent Edge Software',
  description: 'Open-source ACAP tools for understanding and extending Axis network cameras.',
  keywords: ['DGLabWorks', 'ACAP', 'Axis cameras', 'edge computing', 'Edge Vitals', 'open source'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    title: 'DGLabWorks — Independent Edge Software',
    description: 'Open-source ACAP tools for understanding and extending Axis network cameras.',
    siteName: 'DGLabWorks',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'DGLabWorks — Independent edge software' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DGLabWorks — Independent Edge Software',
    description: 'Open-source ACAP tools for understanding and extending Axis network cameras.',
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
