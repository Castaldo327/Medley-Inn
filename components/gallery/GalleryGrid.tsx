'use client';

// ════════════════════════════════════════════════════════════════════════════
// GALLERY GRID COMPONENT
// Filterable photo grid with category tabs and full lightbox.
//
// Features:
//   • Category filter tabs (All / Rooms / Exterior / etc.)
//   • Responsive masonry-style grid using CSS columns
//   • Click any image to open lightbox
//   • Lightbox: keyboard nav (←/→/Esc), caption display, image counter
//   • Smooth filter transition via opacity/transform
// ════════════════════════════════════════════════════════════════════════════

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { galleryImages, galleryCategoryLabels } from '@/data/gallery';
import type { GalleryCategory, GalleryImage } from '@/types';
import { cn } from '@/lib/utils';

// ─── Category filter tabs ──────────────────────────────────────────────────

type FilterValue = 'all' | GalleryCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all',           label: 'All Photos' },
  { value: 'exterior',      label: galleryCategoryLabels['exterior'] },
  { value: 'rooms',         label: galleryCategoryLabels['rooms'] },
  { value: 'common-areas',  label: galleryCategoryLabels['common-areas'] },
  { value: 'dining',        label: galleryCategoryLabels['dining'] },
  { value: 'grounds',       label: galleryCategoryLabels['grounds'] },
  { value: 'local',         label: galleryCategoryLabels['local'] },
];

// ─── Lightbox ─────────────────────────────────────────────────────────────────

interface LightboxProps {
  images:   GalleryImage[];
  index:    number;
  onClose:  () => void;
  onPrev:   () => void;
  onNext:   () => void;
}

function Lightbox({ images, index, onClose, onPrev, onNext }: LightboxProps) {
  const image = images[index];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape')      onClose();
      if (e.key === 'ArrowLeft')   onPrev();
      if (e.key === 'ArrowRight')  onNext();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose, onPrev, onNext]);

  // Lock scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 bg-[rgba(10,6,3,0.97)] flex flex-col items-center justify-center animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Photo lightbox"
      onClick={onClose}
    >
      {/* Top bar */}
      <div
        className="absolute top-0 left-0 right-0 flex items-center justify-between px-5 py-4 z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="font-sans text-sm text-white/50">
          {index + 1} <span className="text-white/30">/ {images.length}</span>
        </span>
        {image.caption && (
          <span className="font-serif text-sm text-white/70 italic hidden sm:block max-w-md text-center truncate">
            {image.caption}
          </span>
        )}
        <button
          type="button"
          onClick={onClose}
          className="flex items-center justify-center w-9 h-9 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          aria-label="Close lightbox"
        >
          <X size={18} />
        </button>
      </div>

      {/* Prev button */}
      {images.length > 1 && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onPrev(); }}
          className="absolute left-3 sm:left-5 z-10 flex items-center justify-center w-11 h-11 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          aria-label="Previous image"
        >
          <ChevronLeft size={22} />
        </button>
      )}

      {/* Image */}
      <div
        className="relative max-w-[90vw] max-h-[80vh] w-full flex items-center justify-center px-14"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          key={image.src}             // re-render on change for transition
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="object-contain max-h-[80vh] w-auto rounded-lg animate-fade-in"
          priority
        />
      </div>

      {/* Next button */}
      {images.length > 1 && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onNext(); }}
          className="absolute right-3 sm:right-5 z-10 flex items-center justify-center w-11 h-11 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          aria-label="Next image"
        >
          <ChevronRight size={22} />
        </button>
      )}

      {/* Caption bar (mobile) */}
      {image.caption && (
        <div className="absolute bottom-0 left-0 right-0 px-5 py-4 text-center sm:hidden">
          <p className="font-serif text-sm text-white/60 italic">{image.caption}</p>
        </div>
      )}

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div
          className="absolute bottom-5 left-1/2 -translate-x-1/2 hidden sm:flex gap-2 px-4"
          onClick={(e) => e.stopPropagation()}
        >
          {images.map((img, i) => (
            <button
              key={img.id}
              type="button"
              aria-label={`View photo ${i + 1}`}
              aria-pressed={i === index}
              className={cn(
                'w-12 h-8 rounded overflow-hidden transition-all duration-150 border-2',
                i === index
                  ? 'border-white/80 opacity-100'
                  : 'border-transparent opacity-40 hover:opacity-70'
              )}
              onClick={() => {
                // Direct navigation — parent re-renders with new index
                // We bubble this up via a custom event
                const evt = new CustomEvent('lightbox-goto', { detail: i });
                document.dispatchEvent(evt);
              }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={48}
                height={32}
                className="object-cover w-full h-full"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Gallery Grid ──────────────────────────────────────────────────────────────

export default function GalleryGrid() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const filtered = activeFilter === 'all'
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeFilter);

  // Smooth filter transition
  function handleFilterChange(value: FilterValue) {
    if (value === activeFilter) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveFilter(value);
      setIsTransitioning(false);
    }, 180);
  }

  // Lightbox navigation
  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const prevImage = useCallback(() => {
    setLightboxIndex((i) => i === null ? null : (i - 1 + filtered.length) % filtered.length);
  }, [filtered.length]);

  const nextImage = useCallback(() => {
    setLightboxIndex((i) => i === null ? null : (i + 1) % filtered.length);
  }, [filtered.length]);

  // Handle direct thumbnail navigation from inside lightbox
  useEffect(() => {
    const handleGoto = (e: Event) => {
      const index = (e as CustomEvent<number>).detail;
      setLightboxIndex(index);
    };
    document.addEventListener('lightbox-goto', handleGoto);
    return () => document.removeEventListener('lightbox-goto', handleGoto);
  }, []);

  return (
    <>
      {/* ── Filter tabs ── */}
      <div className="mb-8">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter photos by category"
        >
          {FILTERS.map(({ value, label }) => {
            // Only show tabs for categories that have images
            const count = value === 'all'
              ? galleryImages.length
              : galleryImages.filter((img) => img.category === value).length;
            if (count === 0) return null;

            const isActive = activeFilter === value;
            return (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleFilterChange(value)}
                className={cn(
                  'flex items-center gap-1.5 px-4 py-2 rounded-full font-sans text-sm transition-all duration-200',
                  isActive
                    ? 'bg-[var(--color-bark)] text-[var(--color-cream)] shadow-[var(--shadow-warm)]'
                    : 'bg-[var(--color-parchment)] text-[var(--color-stone)] hover:bg-[var(--color-parchment-dark)] hover:text-[var(--color-bark)]'
                )}
              >
                {label}
                <span className={cn(
                  'font-sans text-[0.65rem] rounded-full px-1.5 py-0.5 min-w-[1.25rem] text-center',
                  isActive
                    ? 'bg-white/20 text-white/80'
                    : 'bg-[var(--color-parchment-dark)] text-[var(--color-stone)]'
                )}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Image count ── */}
      <p className="font-sans text-xs text-[var(--color-stone)] mb-6">
        Showing {filtered.length} {filtered.length === 1 ? 'photo' : 'photos'}
        {activeFilter !== 'all' && (
          <> in <span className="text-[var(--color-bark)] font-600">
            {galleryCategoryLabels[activeFilter as GalleryCategory]}
          </span></>
        )}
      </p>

      {/* ── Masonry grid ── */}
      <div
        className={cn(
          'columns-1 sm:columns-2 lg:columns-3 gap-4 transition-opacity duration-180',
          isTransitioning ? 'opacity-0' : 'opacity-100'
        )}
        role="list"
        aria-label="Photo gallery"
      >
        {filtered.map((image, i) => (
          <div
            key={image.id}
            className="break-inside-avoid mb-4 group relative rounded-xl overflow-hidden cursor-pointer"
            role="listitem"
            onClick={() => openLightbox(i)}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className="w-full h-auto object-cover transition-transform duration-600 group-hover:scale-[1.03]"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-[rgba(44,30,18,0)] group-hover:bg-[rgba(44,30,18,0.35)] transition-colors duration-300 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <ZoomIn size={18} className="text-white" />
                </div>
                {image.caption && (
                  <p className="font-sans text-xs text-white/90 text-center px-4 max-w-[200px] line-clamp-2">
                    {image.caption}
                  </p>
                )}
              </div>
            </div>

            {/* Category badge */}
            <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <span className="font-sans text-[0.6rem] font-600 tracking-wide uppercase bg-black/40 backdrop-blur-sm text-white/90 rounded-full px-2.5 py-1">
                {galleryCategoryLabels[image.category]}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="font-serif text-[var(--color-stone)]">
            No photos in this category yet.
          </p>
        </div>
      )}

      {/* ── Lightbox ── */}
      {lightboxIndex !== null && (
        <Lightbox
          images={filtered}
          index={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}
    </>
  );
}