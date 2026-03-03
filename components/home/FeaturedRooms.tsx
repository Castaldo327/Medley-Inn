// ════════════════════════════════════════════════════════════════════════════
// FEATURED ROOMS COMPONENT
// Shows the rooms flagged with featured: true from data/rooms.ts
// ════════════════════════════════════════════════════════════════════════════

import Image from 'next/image';
import Link from 'next/link';
import { Users, BedDouble, Bath, ArrowRight } from 'lucide-react';
import { getFeaturedRooms } from '@/data/rooms';
import { formatPrice } from '@/lib/utils';
import type { Room } from '@/types';

// ─── Room card ────────────────────────────────────────────────────────────────

function RoomCard({ room, index }: { room: Room; index: number }) {
  const thumbnail = room.images[0];

  return (
    <article
      className="group flex flex-col bg-white rounded-xl overflow-hidden shadow-[var(--shadow-warm)] hover:shadow-[var(--shadow-warm-xl)] transition-all duration-400 hover:-translate-y-1"
      style={{
        animationDelay: `${index * 120}ms`,
      }}
    >
      {/* Image */}
      <Link
        href={`/rooms/${room.id}`}
        className="block relative aspect-[4/3] overflow-hidden"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={thumbnail.src}
          alt={thumbnail.alt}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(44,30,18,0.4)] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

        {/* Price badge — floats over image */}
        <div className="absolute top-4 right-4 bg-[var(--color-cream)] rounded-lg px-3 py-2 shadow-[var(--shadow-warm)] translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
          <span className="font-display text-xl text-[var(--color-bark)] leading-none">
            {formatPrice(room.pricePerNight)}
          </span>
          <span className="block font-sans text-[0.6rem] text-[var(--color-stone)] tracking-wide uppercase mt-0.5">
            per night
          </span>
        </div>
      </Link>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-6">
        {/* Room meta row */}
        <div className="flex items-center gap-4 mb-3">
          <span className="flex items-center gap-1.5 font-sans text-xs text-[var(--color-stone)]">
            <BedDouble size={13} strokeWidth={1.5} />
            {room.beds} {room.bedType}
          </span>
          <span className="flex items-center gap-1.5 font-sans text-xs text-[var(--color-stone)]">
            <Bath size={13} strokeWidth={1.5} />
            {room.baths} Bath
          </span>
          <span className="flex items-center gap-1.5 font-sans text-xs text-[var(--color-stone)]">
            <Users size={13} strokeWidth={1.5} />
            Up to {room.maxGuests}
          </span>
        </div>

        {/* Room name */}
        <h3 className="font-display text-[1.5rem] text-[var(--color-bark)] leading-tight mb-2">
          <Link
            href={`/rooms/${room.id}`}
            className="hover:text-[var(--color-gold)] transition-colors duration-200"
          >
            {room.name}
          </Link>
        </h3>

        {/* Tagline */}
        <p className="font-serif text-sm text-[var(--color-stone)] leading-relaxed mb-5 flex-1">
          {room.tagline}
        </p>

        {/* Top amenities row */}
        <div className="flex flex-wrap gap-2 mb-5">
          {room.amenities.slice(0, 3).map((amenity) => (
            <span
              key={amenity.label}
              className="font-sans text-[0.65rem] tracking-wide text-[var(--color-sage-dark)] bg-[rgba(122,140,110,0.1)] rounded-full px-2.5 py-1"
            >
              {amenity.label}
            </span>
          ))}
          {room.amenities.length > 3 && (
            <span className="font-sans text-[0.65rem] tracking-wide text-[var(--color-stone)] bg-[var(--color-parchment)] rounded-full px-2.5 py-1">
              +{room.amenities.length - 3} more
            </span>
          )}
        </div>

        {/* CTA */}
        <Link
          href={`/rooms/${room.id}`}
          className="flex items-center justify-between w-full pt-4 border-t border-[var(--color-parchment-dark)] group/cta"
        >
          <span className="font-sans text-[0.8125rem] font-600 tracking-[0.08em] uppercase text-[var(--color-bark)] group-hover/cta:text-[var(--color-gold)] transition-colors duration-200">
            View Room &amp; Book
          </span>
          <ArrowRight
            size={16}
            className="text-[var(--color-sage)] group-hover/cta:text-[var(--color-gold)] group-hover/cta:translate-x-1 transition-all duration-200"
          />
        </Link>
      </div>
    </article>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function FeaturedRooms() {
  const rooms = getFeaturedRooms();

  if (rooms.length === 0) return null;

  return (
    <section
      className="section bg-[var(--color-cream)]"
      aria-labelledby="rooms-heading"
    >
      <div className="container-site">

        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <span className="eyebrow">Our Accommodations</span>
            <h2
              id="rooms-heading"
              className="font-display text-[var(--color-bark)]"
            >
              Every Room, a Retreat
            </h2>
            <p className="font-serif text-[var(--color-stone)] mt-3 max-w-xl leading-relaxed">
              Each room has its own character — thoughtfully appointed with local
              craftsmanship, quality linens, and the details that make a stay
              feel truly personal.
            </p>
          </div>
          <Link
            href="/rooms"
            className="btn btn-secondary btn-sm shrink-0 self-start sm:self-auto"
          >
            View All Rooms
          </Link>
        </div>

        {/* Room cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {rooms.map((room, i) => (
            <RoomCard key={room.id} room={room} index={i} />
          ))}
        </div>

        {/* Bottom callout — direct booking pitch */}
        <div className="mt-14 p-8 bg-[var(--color-parchment)] rounded-xl border border-[var(--color-parchment-dark)] flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <p className="font-sans text-[0.65rem] font-600 tracking-[0.18em] uppercase text-[var(--color-sage)] mb-1">
              Book Direct & Save
            </p>
            <p className="font-display text-2xl text-[var(--color-bark)]">
              Best rate guaranteed when you book with us
            </p>
            <p className="font-sans text-sm text-[var(--color-stone)] mt-1">
              No booking platform fees. Flexible cancellation. Personal service.
            </p>
          </div>
          <Link href="/rooms" className="btn btn-primary shrink-0">
            Check Availability
          </Link>
        </div>
      </div>
    </section>
  );
}