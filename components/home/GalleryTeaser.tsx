// ════════════════════════════════════════════════════════════════════════════
// GALLERY TEASER COMPONENT
// Homepage preview of the gallery — a horizontal masonry-style strip
// that links through to the full /gallery page.
// ════════════════════════════════════════════════════════════════════════════

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { galleryImages } from '@/data/gallery';

// Pick a curated set for the homepage teaser
// Shows a mix of room, exterior, and grounds photos
const TEASER_IDS = ['ext-01', 'room-01', 'grounds-01', 'dining-01', 'room-03', 'common-01'];

export default function GalleryTeaser() {
  const images = TEASER_IDS
    .map((id) => galleryImages.find((img) => img.id === id))
    .filter(Boolean) as typeof galleryImages;

  if (images.length === 0) return null;

  return (
    <section
      className="section bg-[var(--color-parchment)]"
      aria-labelledby="gallery-teaser-heading"
    >
      <div className="container-site">

        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="eyebrow">The Property</span>
            <h2
              id="gallery-teaser-heading"
              className="font-display text-[var(--color-bark)]"
            >
              See It for Yourself
            </h2>
          </div>
          <Link
            href="/gallery"
            className="hidden sm:flex items-center gap-2 font-sans text-sm font-600 text-[var(--color-sage-dark)] hover:text-[var(--color-bark)] transition-colors duration-200 group"
          >
            View Full Gallery
            <ArrowRight
              size={15}
              className="group-hover:translate-x-0.5 transition-transform duration-200"
            />
          </Link>
        </div>

        {/* Image grid — asymmetric layout */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 grid-rows-2 gap-3 h-[400px] md:h-[480px]">

          {/* Large feature image — spans 2 cols and 2 rows */}
          {images[0] && (
            <Link
              href="/gallery"
              className="col-span-2 row-span-2 relative overflow-hidden rounded-xl group"
              aria-label={`View gallery: ${images[0].alt}`}
            >
              <Image
                src={images[0].src}
                alt={images[0].alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(44,30,18,0.25)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            </Link>
          )}

          {/* Remaining images — each spans 1 col × 1 row */}
          {images.slice(1, 6).map((img, i) => (
            <Link
              key={img.id}
              href="/gallery"
              className={`relative overflow-hidden rounded-xl group ${
                i === 4 ? 'col-span-2 md:col-span-1 lg:col-span-1' : ''
              }`}
              aria-label={`View gallery: ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                sizes="(max-width: 768px) 50vw, 16vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(44,30,18,0.2)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

              {/* "View all" overlay on last visible image */}
              {i === 4 && (
                <div className="absolute inset-0 bg-[rgba(44,30,18,0.55)] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="font-sans text-xs font-600 tracking-[0.12em] uppercase text-[var(--color-cream)]">
                    View All
                  </span>
                </div>
              )}
            </Link>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-6 text-center sm:hidden">
          <Link href="/gallery" className="btn btn-secondary btn-sm">
            View Full Gallery
          </Link>
        </div>
      </div>
    </section>
  );
}