'use client';

// ════════════════════════════════════════════════════════════════════════════
// TESTIMONIALS COMPONENT
// Displays guest reviews in a responsive card grid.
// Stars, attribution, and a warm parchment-toned section background.
// ════════════════════════════════════════════════════════════════════════════

import { useState } from 'react';
import { Star, Quote } from 'lucide-react';
import { getFeaturedTestimonials } from '@/data/testimonials';
import { formatShortDate } from '@/lib/utils';
import type { Testimonial } from '@/types';

// ─── Stars ────────────────────────────────────────────────────────────────────

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={13}
          className={i < rating ? 'text-[var(--color-gold)] fill-[var(--color-gold)]' : 'text-[var(--color-parchment-dark)]'}
        />
      ))}
    </div>
  );
}

// ─── Single card ──────────────────────────────────────────────────────────────

function TestimonialCard({ t, index }: { t: Testimonial; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = t.text.length > 180;
  const displayText = isLong && !expanded ? t.text.slice(0, 180).trimEnd() + '…' : t.text;

  // Source label
  const sourceLabel: Record<NonNullable<Testimonial['source']>, string> = {
    google: 'Google',
    tripadvisor: 'TripAdvisor',
    'booking.com': 'Booking.com',
    direct: 'Direct guest',
  };

  return (
    <article
      className="flex flex-col bg-white rounded-xl p-7 shadow-[var(--shadow-warm)] hover:shadow-[var(--shadow-warm-lg)] transition-shadow duration-300"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Quote icon + stars */}
      <div className="flex items-start justify-between mb-4">
        <Quote
          size={28}
          strokeWidth={1}
          className="text-[var(--color-gold-pale)] fill-[var(--color-gold-pale)] -scale-x-100"
          aria-hidden="true"
        />
        <Stars rating={t.rating} />
      </div>

      {/* Review text */}
      <blockquote className="font-serif text-[0.9375rem] text-[var(--color-bark-light)] leading-relaxed flex-1 mb-5">
        &ldquo;{displayText}&rdquo;
        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="ml-1.5 font-sans text-xs text-[var(--color-sage)] hover:text-[var(--color-sage-dark)] underline underline-offset-2 transition-colors"
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
      </blockquote>

      {/* Attribution */}
      <footer className="flex items-end justify-between pt-4 border-t border-[var(--color-parchment-dark)]">
        <div>
          <cite className="not-italic font-sans text-sm font-600 text-[var(--color-bark)]">
            {t.guestName}
          </cite>
          {t.location && (
            <p className="font-sans text-xs text-[var(--color-stone)] mt-0.5">
              {t.location}
            </p>
          )}
        </div>
        <div className="text-right">
          {t.source && (
            <p className="font-sans text-[0.65rem] font-600 tracking-wide uppercase text-[var(--color-sage)]">
              {sourceLabel[t.source]}
            </p>
          )}
          <p className="font-sans text-xs text-[var(--color-stone-light)] mt-0.5">
            {formatShortDate(t.date)}
          </p>
        </div>
      </footer>
    </article>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function Testimonials() {
  const testimonials = getFeaturedTestimonials(3);

  return (
    <section
      className="section bg-[var(--color-parchment)] relative overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      {/* Decorative background text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-display text-[20vw] font-300 text-[rgba(74,55,40,0.03)] leading-none whitespace-nowrap"
        >
          Reviews
        </span>
      </div>

      <div className="container-site relative">

        {/* Section header */}
        <div className="text-center mb-12">
          <span className="eyebrow">Guest Reviews</span>
          <h2 id="testimonials-heading" className="font-display text-[var(--color-bark)]">
            What Our Guests Say
          </h2>
          <p className="font-serif text-[var(--color-stone)] mt-3 max-w-xl mx-auto">
            We let our guests do the talking. Here's what they've shared about
            their stay.
          </p>

          {/* Aggregate rating display */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className="text-[var(--color-gold)] fill-[var(--color-gold)]"
                />
              ))}
            </div>
            <span className="font-display text-2xl text-[var(--color-bark)]">
              5.0
            </span>
            <span className="font-sans text-sm text-[var(--color-stone)]">
              {/* TODO: Update review count from real platform */}
              · 48 reviews on Google &amp; TripAdvisor
            </span>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} t={t} index={i} />
          ))}
        </div>

        {/* Link to more reviews */}
        <div className="text-center mt-10">
          <a
            href="https://google.com" // TODO: Real Google Reviews URL
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-sm text-[var(--color-sage-dark)] hover:text-[var(--color-bark)] underline underline-offset-4 decoration-[var(--color-sage-light)] transition-colors duration-200"
          >
            Read all reviews on Google →
          </a>
        </div>
      </div>
    </section>
  );
}