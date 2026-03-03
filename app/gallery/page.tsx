// ════════════════════════════════════════════════════════════════════════════
// GALLERY PAGE — /gallery
// ════════════════════════════════════════════════════════════════════════════

import type { Metadata } from 'next';
import Link from 'next/link';
import GalleryGrid from '@/components/gallery/GalleryGrid';

export const metadata: Metadata = {
  title: 'Photo Gallery',
  description:
    'Browse photos of our rooms, grounds, dining, and the Vermont landscape surrounding the inn. See what awaits you.',
};

export default function GalleryPage() {
  return (
    <>
      {/* Page header */}
      <div className="page-header">
        <div className="container-site">
          <span className="eyebrow" style={{ color: 'var(--color-gold-light)' }}>
            The Property
          </span>
          <h1 className="mt-2 mb-3">Photo Gallery</h1>
          <p
            className="font-serif max-w-xl mx-auto leading-relaxed"
            style={{ color: 'rgba(245,240,232,0.75)' }}
          >
            A picture is worth a thousand words — and we think ours say{' '}
            <em className="italic">welcome home</em>.
          </p>
        </div>
      </div>

      {/* Gallery */}
      <section className="section bg-[var(--color-cream)]">
        <div className="container-site">
          <GalleryGrid />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section bg-[var(--color-parchment)]">
        <div className="container-site text-center">
          <span className="eyebrow justify-center">Ready to Experience It?</span>
          <h2 className="font-display text-[var(--color-bark)] mt-2 mb-4">
            Book Your Stay
          </h2>
          <p className="font-serif text-[var(--color-stone)] max-w-lg mx-auto mb-8 leading-relaxed">
            Photos only tell half the story. Come and discover the rest for yourself.
          </p>
          <Link href="/rooms" className="btn btn-primary btn-lg">
            View Rooms &amp; Availability
          </Link>
        </div>
      </section>
    </>
  );
}