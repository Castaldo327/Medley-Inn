// ════════════════════════════════════════════════════════════════════════════
// ROOM CARD COMPONENT
// Used on the /rooms listing page. Richer than the homepage FeaturedRooms
// card — shows more info and a direct booking nudge.
// ════════════════════════════════════════════════════════════════════════════

import Image from 'next/image';
import Link from 'next/link';
import { Users, BedDouble, Bath, Maximize2, ArrowRight } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import type { Room } from '@/types';

interface RoomCardProps {
  room: Room;
}

export default function RoomCard({ room }: RoomCardProps) {
  const thumbnail = room.images[0];

  return (
    <article className="group grid grid-cols-1 md:grid-cols-2 bg-white rounded-2xl overflow-hidden shadow-[var(--shadow-warm)] hover:shadow-[var(--shadow-warm-xl)] transition-all duration-400 hover:-translate-y-1">

      {/* Image */}
      <Link
        href={`/rooms/${room.id}`}
        className="relative min-h-[260px] md:min-h-0 overflow-hidden"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={thumbnail.src}
          alt={thumbnail.alt}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[rgba(44,30,18,0.15)] md:to-[rgba(44,30,18,0.25)]" />
      </Link>

      {/* Content */}
      <div className="flex flex-col p-7 lg:p-8">

        {/* Room stats row */}
        <div className="flex flex-wrap items-center gap-4 mb-3">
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
          {room.squareFeet && (
            <span className="flex items-center gap-1.5 font-sans text-xs text-[var(--color-stone)]">
              <Maximize2 size={12} strokeWidth={1.5} />
              {room.squareFeet} sq ft
            </span>
          )}
        </div>

        {/* Name */}
        <h2 className="font-display text-[1.75rem] text-[var(--color-bark)] leading-tight mb-2">
          <Link
            href={`/rooms/${room.id}`}
            className="hover:text-[var(--color-gold)] transition-colors duration-200"
          >
            {room.name}
          </Link>
        </h2>

        {/* Tagline */}
        <p className="font-serif text-sm text-[var(--color-stone)] leading-relaxed mb-5 flex-1">
          {room.tagline}
        </p>

        {/* Top amenities */}
        <div className="flex flex-wrap gap-2 mb-6">
          {room.amenities.slice(0, 4).map((a) => (
            <span
              key={a.label}
              className="font-sans text-[0.65rem] tracking-wide text-[var(--color-sage-dark)] bg-[rgba(122,140,110,0.1)] rounded-full px-2.5 py-1"
            >
              {a.label}
            </span>
          ))}
          {room.amenities.length > 4 && (
            <span className="font-sans text-[0.65rem] tracking-wide text-[var(--color-stone)] bg-[var(--color-parchment)] rounded-full px-2.5 py-1">
              +{room.amenities.length - 4} more
            </span>
          )}
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-5 border-t border-[var(--color-parchment-dark)]">
          <div>
            <span className="font-display text-2xl text-[var(--color-bark)]">
              {formatPrice(room.pricePerNight)}
            </span>
            <span className="font-sans text-sm text-[var(--color-stone)] ml-1">
              / night
            </span>
          </div>
          <Link
            href={`/rooms/${room.id}`}
            className="btn btn-primary btn-sm"
          >
            View &amp; Book
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}