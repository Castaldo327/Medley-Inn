// ════════════════════════════════════════════════════════════════════════════
// HOMEPAGE  /app/page.tsx
//
// Composes home sections in this order:
//   1. Hero               — full-viewport opener with quick-search
//   2. FeaturedRooms      — 3-column room card grid
//   3. BreakfastBanner    — full-bleed split section
//   4. LocationHighlight  — split image + "four seasons" grid
//   5. GalleryTeaser      — asymmetric photo strip
//   6. Testimonials       — guest review cards
//   7. Final CTA          — simple bold call to action
// ════════════════════════════════════════════════════════════════════════════

import type { Metadata } from 'next';
import Hero              from '@/components/home/Hero';
import FeaturedRooms     from '@/components/home/FeaturedRooms';
import BreakfastBanner   from '@/components/home/BreakfastBanner';
import LocationHighlight from '@/components/home/LocationHighlight';
import GalleryTeaser     from '@/components/home/GalleryTeaser';
import Testimonials      from '@/components/home/Testimonials';
import Link              from 'next/link';

// ─── Page metadata ────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  // Root layout handles the default title; this overrides for homepage
  title: {
    absolute: `${process.env.NEXT_PUBLIC_BNB_NAME ?? 'Vermont Bed & Breakfast'} — A Vermont Inn`,
  },
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      {/* 1. Hero — full viewport */}
      <Hero />

      {/* 2. Featured rooms */}
      <FeaturedRooms />

      {/* 3. Breakfast feature */}
      <BreakfastBanner />

      {/* 4. Location / four seasons */}
      <LocationHighlight />

      {/* 5. Gallery teaser */}
      <GalleryTeaser />

      {/* 6. Testimonials */}
      <Testimonials />

      {/* 7. Final CTA band */}
      <section
        className="section bg-[var(--color-bark)] relative overflow-hidden"
        aria-label="Book your stay"
      >
        {/* Subtle radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(196,151,58,0.12) 0%, transparent 65%)',
          }}
        />

        <div className="container-site relative text-center">
          {/* Ornament */}
          <div className="flex items-center justify-center gap-3 mb-8" aria-hidden="true">
            <div className="h-px w-12 bg-[rgba(245,240,232,0.2)]" />
            <span className="text-[var(--color-gold)] text-lg">✦</span>
            <div className="h-px w-12 bg-[rgba(245,240,232,0.2)]" />
          </div>

          <span className="eyebrow" style={{ color: 'var(--color-gold-light)' }}>
            Your Vermont Escape Awaits
          </span>

          <h2 className="font-display text-[var(--color-cream)] mt-2 mb-4 max-w-2xl mx-auto">
            {/* TODO: Update with real inn name */}
            Ready to Experience Vermont?
          </h2>

          <p className="font-serif text-[rgba(245,240,232,0.72)] max-w-xl mx-auto mb-10 leading-relaxed">
            {/* TODO: Replace with real closing copy */}
            Rooms fill quickly, especially during foliage season and ski weekends.
            Book direct for the best rate and a personal touch you won't find
            on any booking platform.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/rooms" className="btn btn-gold btn-lg">
              Check Availability
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Ask Us Anything
            </Link>
          </div>

          {/* Trust micro-copy */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 mt-8">
            {[
              'Best rate guaranteed',
              'Free cancellation · 7+ days notice',
              'No booking fees',
            ].map((item) => (
              <span
                key={item}
                className="flex items-center gap-1.5 font-sans text-xs text-[rgba(245,240,232,0.5)]"
              >
                <span className="text-[var(--color-gold)] opacity-70">✓</span>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}