'use client';

// ════════════════════════════════════════════════════════════════════════════
// ROOM GALLERY COMPONENT
// Thumbnail strip + click-to-expand lightbox for room photos.
// ════════════════════════════════════════════════════════════════════════════

import { useState } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import type { RoomImage } from '@/types';

interface RoomGalleryProps {
  images: RoomImage[];
  roomName: string;
}

export default function RoomGallery({ images, roomName }: RoomGalleryProps) {
  const [activeIndex,   setActiveIndex]   = useState(0);
  const [lightboxOpen,  setLightboxOpen]  = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  if (images.length === 0) return null;

  const hero      = images[activeIndex];
  const thumbs    = images;

  function openLightbox(index: number) {
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    setLightboxOpen(false);
    document.body.style.overflow = '';
  }

  function prevLightbox() {
    setLightboxIndex((i) => (i - 1 + images.length) % images.length);
  }

  function nextLightbox() {
    setLightboxIndex((i) => (i + 1) % images.length);
  }

  function handleLightboxKey(e: React.KeyboardEvent) {
    if (e.key === 'ArrowLeft')  prevLightbox();
    if (e.key === 'ArrowRight') nextLightbox();
    if (e.key === 'Escape')     closeLightbox();
  }

  return (
    <>
      {/* ── Main gallery ── */}
      <div className="space-y-3">

        {/* Hero image */}
        <div
          className="relative aspect-[16/9] rounded-xl overflow-hidden cursor-zoom-in group"
          onClick={() => openLightbox(activeIndex)}
        >
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            priority
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            sizes="(max-width: 1024px) 100vw, 55vw"
          />
          <div className="absolute inset-0 bg-[rgba(0,0,0,0)] group-hover:bg-[rgba(0,0,0,0.08)] transition-colors duration-300" />
          <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-[rgba(0,0,0,0.45)] backdrop-blur-sm text-white rounded-lg px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <ZoomIn size={13} />
            <span className="font-sans text-xs">Expand</span>
          </div>
          {images.length > 1 && (
            <div className="absolute bottom-3 left-3 bg-[rgba(0,0,0,0.45)] backdrop-blur-sm text-white rounded-lg px-2.5 py-1">
              <span className="font-sans text-xs">
                {activeIndex + 1} / {images.length}
              </span>
            </div>
          )}
        </div>

        {/* Thumbnail strip */}
        {images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {thumbs.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveIndex(i)}
                className={`relative shrink-0 w-20 h-14 rounded-lg overflow-hidden transition-all duration-200 ${
                  i === activeIndex
                    ? 'ring-2 ring-[var(--color-bark)] ring-offset-1'
                    : 'opacity-60 hover:opacity-100'
                }`}
                aria-label={`View photo ${i + 1}: ${img.alt}`}
                aria-pressed={i === activeIndex}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ── Lightbox ── */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.95)] flex items-center justify-center"
          onClick={closeLightbox}
          onKeyDown={handleLightboxKey}
          role="dialog"
          aria-modal="true"
          aria-label={`Photo gallery for ${roomName}`}
          tabIndex={0}
        >
          {/* Close */}
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-[rgba(255,255,255,0.1)] text-white hover:bg-[rgba(255,255,255,0.2)] transition-colors"
            aria-label="Close gallery"
          >
            <X size={20} />
          </button>

          {/* Counter */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 font-sans text-sm text-white opacity-70">
            {lightboxIndex + 1} / {images.length}
          </div>

          {/* Prev */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); prevLightbox(); }}
              className="absolute left-4 z-10 flex items-center justify-center w-12 h-12 rounded-full bg-[rgba(255,255,255,0.1)] text-white hover:bg-[rgba(255,255,255,0.2)] transition-colors"
              aria-label="Previous photo"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          {/* Image */}
          <div
            className="relative w-full max-w-5xl max-h-[85vh] mx-12"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[lightboxIndex].src}
              alt={images[lightboxIndex].alt}
              width={1200}
              height={800}
              className="object-contain w-full h-full max-h-[85vh] rounded-lg"
            />
            {images[lightboxIndex].alt && (
              <p className="text-center font-sans text-sm text-white opacity-60 mt-3">
                {images[lightboxIndex].alt}
              </p>
            )}
          </div>

          {/* Next */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); nextLightbox(); }}
              className="absolute right-4 z-10 flex items-center justify-center w-12 h-12 rounded-full bg-[rgba(255,255,255,0.1)] text-white hover:bg-[rgba(255,255,255,0.2)] transition-colors"
              aria-label="Next photo"
            >
              <ChevronRight size={24} />
            </button>
          )}
        </div>
      )}
    </>
  );
}