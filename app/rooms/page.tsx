// ════════════════════════════════════════════════════════════════════════════
// ROOMS LISTING PAGE — /rooms
// Shows all available rooms with search params pre-populated from hero widget.
// ════════════════════════════════════════════════════════════════════════════

import type { Metadata } from 'next';
import Link from 'next/link';
import { CalendarDays, Users } from 'lucide-react';
import { getAvailableRooms } from '@/data/rooms';
import RoomCard from '@/components/rooms/RoomCard';
import { formatDisplayDate } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Our Rooms',
  description:
    'Four unique rooms in a lovingly restored Vermont farmhouse. Each thoughtfully appointed with local craftsmanship and quality linens. Book direct for the best rate.',
};

interface RoomsPageProps {
  searchParams: {
    checkIn?:  string;
    checkOut?: string;
    guests?:   string;
  };
}

export default function RoomsPage({ searchParams }: RoomsPageProps) {
  const rooms = getAvailableRooms();

  const hasSearch = searchParams.checkIn && searchParams.checkOut;
  const guestCount = searchParams.guests ? parseInt(searchParams.guests, 10) : null;

  return (
    <>
      {/* Page header */}
      <div className="page-header">
        <div className="container-site">
          <span className="eyebrow" style={{ color: 'var(--color-gold-light)' }}>
            Accommodations
          </span>
          <h1 className="mt-2 mb-3">Our Rooms</h1>
          <p className="font-serif text-[rgba(245,240,232,0.75)] max-w-xl mx-auto leading-relaxed">
            Four distinct rooms — each with its own character, views, and story.
            All include a full Vermont breakfast each morning.
          </p>

          {/* Search context banner — shown when arriving from hero search */}
          {hasSearch && (
            <div className="mt-6 inline-flex items-center gap-4 bg-[rgba(245,240,232,0.1)] backdrop-blur-sm border border-[rgba(245,240,232,0.2)] rounded-xl px-5 py-3">
              <div className="flex items-center gap-2">
                <CalendarDays size={15} className="text-[var(--color-gold-light)]" />
                <span className="font-sans text-sm text-[var(--color-cream)]">
                  {formatDisplayDate(searchParams.checkIn!)}
                  {' → '}
                  {formatDisplayDate(searchParams.checkOut!)}
                </span>
              </div>
              {guestCount && (
                <>
                  <span className="text-[rgba(245,240,232,0.3)]">·</span>
                  <div className="flex items-center gap-2">
                    <Users size={15} className="text-[var(--color-gold-light)]" />
                    <span className="font-sans text-sm text-[var(--color-cream)]">
                      {guestCount} {guestCount === 1 ? 'guest' : 'guests'}
                    </span>
                  </div>
                </>
              )}
              <Link
                href="/rooms"
                className="font-sans text-xs text-[rgba(245,240,232,0.5)] hover:text-[var(--color-cream)] underline underline-offset-2 transition-colors"
              >
                Clear
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Rooms list */}
      <section className="section bg-[var(--color-cream)]">
        <div className="container-site">

          {/* Passes search params as data attrs for booking widgets to read */}
          <div
            className="flex flex-col gap-8"
            data-checkin={searchParams.checkIn  ?? ''}
            data-checkout={searchParams.checkOut ?? ''}
            data-guests={searchParams.guests    ?? ''}
          >
            {rooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>

          {rooms.length === 0 && (
            <div className="text-center py-20">
              <p className="font-display text-2xl text-[var(--color-bark)] mb-3">
                No rooms available right now
              </p>
              <p className="font-serif text-[var(--color-stone)] mb-6">
                Please check back soon or contact us directly.
              </p>
              <Link href="/contact" className="btn btn-primary">
                Contact Us
              </Link>
            </div>
          )}

          {/* Bottom policy callout */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                title: 'Breakfast Included',
                body:  'Every room rate includes a full Vermont farmhouse breakfast for all guests each morning.',
              },
              {
                title: 'Free Cancellation',
                body:  'Cancel up to 7 days before check-in for a full refund. No questions asked.',
              },
              {
                title: 'Best Rate Direct',
                body:  'Booking direct means no platform fees and a personal touch from us before you arrive.',
              },
            ].map(({ title, body }) => (
              <div
                key={title}
                className="text-center p-6 rounded-xl bg-[var(--color-parchment)] border border-[var(--color-parchment-dark)]"
              >
                <h3 className="font-display text-xl text-[var(--color-bark)] mb-2">
                  {title}
                </h3>
                <p className="font-sans text-sm text-[var(--color-stone)] leading-relaxed">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}