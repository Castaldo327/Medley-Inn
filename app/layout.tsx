// ════════════════════════════════════════════════════════════════════════════
// ROOT LAYOUT
// Loads fonts, sets global metadata, wraps everything in the site shell.
// ════════════════════════════════════════════════════════════════════════════

import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Lora, DM_Sans } from 'next/font/google';
import { Toaster } from 'sonner';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import '@/styles/globals.css';

// ─── Fonts ────────────────────────────────────────────────────────────────────

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

// ─── Metadata ────────────────────────────────────────────────────────────────
// TODO: Update all metadata with real business info before launch

const BNB_NAME = process.env.NEXT_PUBLIC_BNB_NAME ?? 'Vermont Bed & Breakfast';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://your-bnb.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BNB_NAME} — A Vermont Inn`,
    template: `%s | ${BNB_NAME}`,
  },
  description:
    'A lovingly restored Vermont farmhouse inn offering warm hospitality, farm-fresh breakfasts, and an unforgettable New England experience. Book your stay today.',
  // TODO: Replace with real keywords relevant to the B&B location
  keywords: [
    'Vermont bed and breakfast',
    'Vermont inn',
    'Vermont B&B',
    'Vermont lodging',
    'New England bed and breakfast',
    'romantic getaway Vermont',
    'Vermont foliage',
  ],
  authors: [{ name: BNB_NAME }],
  creator: BNB_NAME,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: BNB_NAME,
    title: `${BNB_NAME} — A Vermont Inn`,
    description:
      'A lovingly restored Vermont farmhouse inn. Warm hospitality, farm-fresh breakfasts, and an unforgettable New England experience.',
    // TODO: Add a real OG image at /public/og-image.jpg (1200×630px)
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: `${BNB_NAME} — Vermont Bed & Breakfast`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BNB_NAME} — A Vermont Inn`,
    description: 'A lovingly restored Vermont farmhouse inn.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    // TODO: Replace with real favicons — generate at https://realfavicongenerator.net
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#4A3728',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

// ─── Layout ───────────────────────────────────────────────────────────────────

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${lora.variable} ${dmSans.variable}`}
    >
      <body>
        {/* Skip to main content — accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 btn btn-primary btn-sm"
        >
          Skip to main content
        </a>

        {/* Site navigation */}
        <Navbar />

        {/* Page content */}
        <main id="main-content">
          {children}
        </main>

        {/* Site footer */}
        <Footer />

        {/* Toast notifications (booking confirmations, errors, etc.) */}
        <Toaster
          position="bottom-right"
          expand={false}
          richColors
          closeButton
          toastOptions={{
            duration: 5000,
            style: {
              fontFamily: 'var(--font-sans)',
            },
          }}
        />
      </body>
    </html>
  );
}