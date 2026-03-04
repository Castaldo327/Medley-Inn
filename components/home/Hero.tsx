'use client';

// ════════════════════════════════════════════════════════════════════════════
// HERO COMPONENT
//
// Full-viewport opening section. Features:
//   • Full-bleed background image with dark gradient overlay
//   • Staggered animated headline entrance
//   • Inline quick-search bar (dates + guests + CTA)
//   • Scroll indicator arrow
//
// TODO: Replace hero image src with real property exterior photo.
//       Ideal spec: landscape, 2400×1400px minimum, high contrast sky/grounds
//       Place at /public/images/hero/hero-main.jpg  OR use Cloudinary URL
// ════════════════════════════════════════════════════════════════════════════

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { CalendarDays, Users, ChevronDown, ArrowRight } from 'lucide-react';
import { format, addDays } from 'date-fns';
import { cn } from '@/lib/utils';

// ─── Hero image config ────────────────────────────────────────────────────────
// TODO: Replace with real hero photo
const HERO_IMAGE = {
  src:    'https://photos.zillowstatic.com/fp/d064ec8091a4066cdcf85651ff056c57-cc_ft_1536.webp',
  alt:    'Maine countryside in autumn — rolling hills and farmland',
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function Hero() {
  const router  = useRouter();
  const today   = new Date();

  const [checkIn,  setCheckIn]  = useState<string>(format(today, 'yyyy-MM-dd'));
  const [checkOut, setCheckOut] = useState<string>(format(addDays(today, 2), 'yyyy-MM-dd'));
  const [guests,   setGuests]   = useState<number>(2);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams({ checkIn, checkOut, guests: String(guests) });
    router.push(`/rooms?${params.toString()}`);
  }

  return (
    <section
      className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden"
      aria-label="Welcome to Medley Bed & Breakfast"
    >
      {/* ── Background image ── */}
      <div className="absolute inset-0 z-0">
        <Image
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          fill
          priority
          quality={90}
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Multi-layer gradient for depth and text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(30,20,10,0.55)] via-[rgba(30,20,10,0.35)] to-[rgba(30,20,10,0.75)]" />
        {/* Subtle warm vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(20,12,5,0.4)_100%)]" />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 container-site flex flex-col items-center text-center pt-28 pb-20">

        {/* Eyebrow */}
        <span
          className="animate-fade-up font-sans text-[0.65rem] font-600 tracking-[0.28em] uppercase text-[var(--color-gold-light)] mb-6"
          style={{ animationDelay: '100ms' }}
        >
          {/* TODO: Replace with real location / tagline descriptor */}
          Lincolnsville, Maine - est 2026
        </span>

        {/* Main headline */}
        <h1
          className="animate-fade-up font-display text-[var(--color-cream)] max-w-4xl leading-[1.05] mb-6"
          style={{ animationDelay: '250ms' }}
        >
          {/* TODO: Replace with real inn name and tagline */}
          A Place to Rest.<br />
          <em className="italic text-[var(--color-gold-light)]">In Coastal Maine.</em>
        </h1>

        {/* Subheadline */}
        <p
          className="animate-fade-up font-serif text-[rgba(245,240,232,0.82)] text-lg sm:text-xl max-w-2xl leading-relaxed mb-12"
          style={{ animationDelay: '400ms' }}
        >
          {/* TODO: Replace with real description */}
          Six unique rooms in a lovingly restored coastal Victorian. Farm-fresh
          breakfasts, Oceanm views, and the warmth of true Maine hospitality.
        </p>

        {/* ── Quick-search bar ── */}
        <div
          className="animate-fade-up w-full max-w-3xl"
          style={{ animationDelay: '550ms' }}
        >
          <form
            onSubmit={handleSearch}
            className="bg-[rgba(245,240,232,0.97)] backdrop-blur-md rounded-xl shadow-[var(--shadow-warm-xl)] overflow-hidden"
            aria-label="Quick room search"
          >
            <div className="flex flex-col sm:flex-row">

              {/* Check-in */}
              <div className="flex-1 flex items-center gap-3 px-5 py-4 border-b sm:border-b-0 sm:border-r border-[var(--color-parchment-dark)]">
                <CalendarDays size={18} className="text-[var(--color-sage)] shrink-0" />
                <div className="flex-1 min-w-0">
                  <label
                    htmlFor="hero-checkin"
                    className="block font-sans text-[0.65rem] font-600 tracking-[0.12em] uppercase text-[var(--color-stone)] mb-0.5"
                  >
                    Check-in
                  </label>
                  <input
                    id="hero-checkin"
                    type="date"
                    value={checkIn}
                    min={format(today, 'yyyy-MM-dd')}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full font-sans text-[0.9375rem] text-[var(--color-bark)] bg-transparent border-none outline-none cursor-pointer"
                    required
                  />
                </div>
              </div>

              {/* Check-out */}
              <div className="flex-1 flex items-center gap-3 px-5 py-4 border-b sm:border-b-0 sm:border-r border-[var(--color-parchment-dark)]">
                <CalendarDays size={18} className="text-[var(--color-sage)] shrink-0" />
                <div className="flex-1 min-w-0">
                  <label
                    htmlFor="hero-checkout"
                    className="block font-sans text-[0.65rem] font-600 tracking-[0.12em] uppercase text-[var(--color-stone)] mb-0.5"
                  >
                    Check-out
                  </label>
                  <input
                    id="hero-checkout"
                    type="date"
                    value={checkOut}
                    min={checkIn || format(addDays(today, 1), 'yyyy-MM-dd')}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full font-sans text-[0.9375rem] text-[var(--color-bark)] bg-transparent border-none outline-none cursor-pointer"
                    required
                  />
                </div>
              </div>

              {/* Guests */}
              <div className="flex items-center gap-3 px-5 py-4 border-b sm:border-b-0 sm:border-r border-[var(--color-parchment-dark)]">
                <Users size={18} className="text-[var(--color-sage)] shrink-0" />
                <div>
                  <label
                    htmlFor="hero-guests"
                    className="block font-sans text-[0.65rem] font-600 tracking-[0.12em] uppercase text-[var(--color-stone)] mb-0.5"
                  >
                    Guests
                  </label>
                  <select
                    id="hero-guests"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="font-sans text-[0.9375rem] text-[var(--color-bark)] bg-transparent border-none outline-none cursor-pointer pr-2"
                  >
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Search CTA */}
              <button
                type="submit"
                className="flex items-center justify-center gap-2 px-7 py-4 bg-[var(--color-bark)] hover:bg-[var(--color-bark-light)] text-[var(--color-cream)] font-sans text-[0.8125rem] font-600 tracking-[0.1em] uppercase transition-colors duration-200 group"
                aria-label="Search available rooms"
              >
                <span>Search</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </button>
            </div>
          </form>

          {/* Trust signals below search bar */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-4">
            {[
              'No booking fees',
              'Free cancellation · 7+ days',
              'Best rate guaranteed',
            ].map((signal) => (
              <span
                key={signal}
                className="flex items-center gap-1.5 font-sans text-xs text-[rgba(245,240,232,0.7)]"
              >
                <span className="text-[var(--color-gold-light)]">✓</span>
                {signal}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: '900ms' }}>
        <span className="font-sans text-[0.6rem] tracking-[0.2em] uppercase text-[rgba(245,240,232,0.5)]">
          Scroll
        </span>
        <ChevronDown
          size={18}
          className="text-[rgba(245,240,232,0.5)] animate-bounce"
          style={{ animationDuration: '2s' }}
        />
      </div>
    </section>
  );
}