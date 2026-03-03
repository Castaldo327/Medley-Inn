import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Users, BedDouble, Bath, Maximize2, Clock } from 'lucide-react';
import { getRoomById, rooms } from '@/data/rooms';
import { formatPrice } from '@/lib/utils';
import RoomGallery from '@/components/rooms/RoomGallery';
import RoomAmenities from '@/components/rooms/RoomAmenities';
import BookingWidget from '@/components/booking/BookingWidget';

interface RoomPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.id }));
}

export function generateMetadata({ params }: RoomPageProps): Metadata {
  const room = getRoomById(params.slug);
  if (!room) return { title: 'Room Not Found' };

  return {
    title: room.name,
    description: room.tagline,
    openGraph: {
      title: room.name,
      description: room.tagline,
      images: room.images[0] ? [{ url: room.images[0].src, alt: room.images[0].alt }] : [],
    },
  };
}

export default function RoomPage({ params }: RoomPageProps) {
  const room = getRoomById(params.slug);
  if (!room) notFound();

  const descriptionParagraphs = room.description.split('\n\n').filter(Boolean);

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-[var(--color-parchment)] border-b border-[var(--color-parchment-dark)] pt-20">
        <div className="container-site py-4">
          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 font-sans text-sm text-[var(--color-stone)] hover:text-[var(--color-bark)] transition-colors"
          >
            <ArrowLeft size={14} />
            Back to All Rooms
          </Link>
        </div>
      </div>

      <section className="section bg-[var(--color-cream)]">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 lg:gap-12 items-start">

            {/* ── Left column: Room content ── */}
            <div>
              {/* Gallery */}
              <RoomGallery images={room.images} roomName={room.name} />

              {/* Room header */}
              <div className="mt-8">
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
                    Up to {room.maxGuests} guests
                  </span>
                  {room.squareFeet && (
                    <span className="flex items-center gap-1.5 font-sans text-xs text-[var(--color-stone)]">
                      <Maximize2 size={12} strokeWidth={1.5} />
                      {room.squareFeet} sq ft
                    </span>
                  )}
                </div>

                <h1 className="font-display text-[var(--color-bark)] mb-2">
                  {room.name}
                </h1>
                <p className="font-serif text-lg text-[var(--color-stone)] leading-relaxed">
                  {room.tagline}
                </p>
              </div>

              {/* Price display (mobile only — desktop shows in widget) */}
              <div className="lg:hidden mt-6 p-5 bg-[var(--color-parchment)] rounded-xl border border-[var(--color-parchment-dark)] flex items-center justify-between">
                <div>
                  <span className="font-display text-2xl text-[var(--color-bark)]">
                    {formatPrice(room.pricePerNight)}
                  </span>
                  <span className="font-sans text-sm text-[var(--color-stone)] ml-1">
                    / night
                  </span>
                </div>
                <div className="flex items-center gap-2 font-sans text-xs text-[var(--color-sage)]">
                  <Clock size={12} />
                  Check-in {room.checkInTime}
                </div>
              </div>

              {/* Divider */}
              <hr className="hr-warm my-8" />

              {/* Description */}
              <div className="prose-warm">
                <h2 className="font-display text-xl text-[var(--color-bark)] mb-4">
                  About This Room
                </h2>
                {descriptionParagraphs.map((para, i) => (
                  <p key={i} className="font-serif text-[var(--color-bark-light)] leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              {/* Divider */}
              <hr className="hr-warm my-8" />

              {/* Amenities */}
              <div>
                <h2 className="font-display text-xl text-[var(--color-bark)] mb-5">
                  Room Amenities
                </h2>
                <RoomAmenities amenities={room.amenities} columns={2} />
              </div>

              {/* Divider */}
              <hr className="hr-warm my-8" />

              {/* Policies */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-5 rounded-xl bg-[var(--color-parchment)] border border-[var(--color-parchment-dark)]">
                  <h3 className="font-sans text-xs font-600 tracking-[0.12em] uppercase text-[var(--color-sage-dark)] mb-2">
                    Check-in / Check-out
                  </h3>
                  <p className="font-sans text-sm text-[var(--color-bark-light)]">
                    Check-in: {room.checkInTime}<br />
                    Check-out: {room.checkOutTime}
                  </p>
                  <p className="font-sans text-xs text-[var(--color-stone)] mt-2">
                    Late arrival? Just let us know in advance.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-[var(--color-parchment)] border border-[var(--color-parchment-dark)]">
                  <h3 className="font-sans text-xs font-600 tracking-[0.12em] uppercase text-[var(--color-sage-dark)] mb-2">
                    Cancellation Policy
                  </h3>
                  <p className="font-sans text-sm text-[var(--color-bark-light)]">
                    Free cancellation up to 7 days before check-in.
                  </p>
                  <p className="font-sans text-xs text-[var(--color-stone)] mt-2">
                    Full refund, no questions asked.
                  </p>
                </div>
              </div>
            </div>

            {/* ── Right column: Booking widget (sticky) ── */}
            <aside className="hidden lg:block sticky top-24">
              {/* Price header */}
              <div className="mb-4 flex items-baseline justify-between">
                <div>
                  <span className="font-display text-3xl text-[var(--color-bark)]">
                    {formatPrice(room.pricePerNight)}
                  </span>
                  <span className="font-sans text-sm text-[var(--color-stone)] ml-1">
                    / night
                  </span>
                </div>
              </div>

              <BookingWidget room={room} />

              {/* Trust signals */}
              <div className="mt-4 flex flex-col gap-2">
                {[
                  'Breakfast included with every stay',
                  'Free cancellation — 7+ days notice',
                  'Best rate guaranteed when booking direct',
                ].map((signal) => (
                  <div key={signal} className="flex items-center gap-2">
                    <span className="text-[var(--color-sage)] text-xs">&#10003;</span>
                    <span className="font-sans text-xs text-[var(--color-stone)]">
                      {signal}
                    </span>
                  </div>
                ))}
              </div>
            </aside>

            {/* Mobile booking CTA (fixed bottom bar) */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-[var(--color-parchment-dark)] shadow-[0_-4px_16px_rgba(0,0,0,0.08)] px-4 py-3 flex items-center justify-between">
              <div>
                <span className="font-display text-xl text-[var(--color-bark)]">
                  {formatPrice(room.pricePerNight)}
                </span>
                <span className="font-sans text-xs text-[var(--color-stone)] ml-1">
                  / night
                </span>
              </div>
              <a href="#booking" className="btn btn-gold btn-sm">
                Book Now
              </a>
            </div>

            {/* Mobile booking widget (below content) */}
            <div id="booking" className="lg:hidden">
              <BookingWidget room={room} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
