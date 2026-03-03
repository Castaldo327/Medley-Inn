// ════════════════════════════════════════════════════════════════════════════
// BOOKING SUCCESS PAGE — /booking/success
// Stripe redirects here after a completed checkout session.
// Verifies the session server-side and shows confirmation details.
// ════════════════════════════════════════════════════════════════════════════

import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, CalendarDays, Mail, Phone, ArrowRight } from 'lucide-react';
import { stripe } from '@/lib/stripe';
import { getBookingByStripeSession } from '@/lib/bookings';
import { getRoomById } from '@/data/rooms';
import { formatDisplayDate, formatPrice } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Booking Confirmed',
  description: 'Your reservation is confirmed. We look forward to welcoming you.',
  robots: { index: false }, // Don't index success pages
};

interface SuccessPageProps {
  searchParams: { session_id?: string };
}

export default async function BookingSuccessPage({ searchParams }: SuccessPageProps) {
  const sessionId = searchParams.session_id;

  // If no session ID, show generic success (shouldn't normally happen)
  if (!sessionId) {
    return <GenericSuccess />;
  }

  // Verify the session and fetch booking details server-side
  let bookingDetails: {
    guestName: string;
    guestEmail: string;
    roomName: string;
    checkIn: string;
    checkOut: string;
    nights: number;
    guests: number;
    totalPrice: number;
    bookingId: string;
  } | null = null;

  try {
    // Fetch from Stripe to verify payment succeeded
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status === 'paid') {
      // Try to get our booking record
      const booking = await getBookingByStripeSession(sessionId);
      const room    = booking ? getRoomById(booking.roomId) : null;

      if (booking) {
        bookingDetails = {
          guestName:  booking.guestName,
          guestEmail: booking.guestEmail,
          roomName:   room?.name ?? booking.roomId,
          checkIn:    booking.checkIn,
          checkOut:   booking.checkOut,
          nights:     booking.nights,
          guests:     booking.guests,
          totalPrice: booking.totalPrice,
          bookingId:  booking.id.toUpperCase().slice(0, 8),
        };
      } else {
        // Booking might not be in DB yet (webhook not processed) — use metadata
        const m = session.metadata ?? {};
        bookingDetails = {
          guestName:  m.guestName  ?? session.customer_details?.name ?? 'Guest',
          guestEmail: m.guestEmail ?? session.customer_email ?? '',
          roomName:   m.roomName   ?? 'Your Room',
          checkIn:    m.checkIn    ?? '',
          checkOut:   m.checkOut   ?? '',
          nights:     parseInt(m.nights ?? '1', 10),
          guests:     parseInt(m.guests ?? '1', 10),
          totalPrice: parseFloat(m.totalPrice ?? '0'),
          bookingId:  sessionId.slice(-8).toUpperCase(),
        };
      }
    }
  } catch (err) {
    console.error('[booking/success] Error verifying session:', err);
  }

  if (!bookingDetails) {
    return <GenericSuccess />;
  }

  const BNB_PHONE = process.env.NEXT_PUBLIC_BNB_PHONE ?? '(802) 555-0100';
  const BNB_EMAIL = process.env.NEXT_PUBLIC_BNB_EMAIL ?? 'hello@your-bnb.com';

  return (
    <div className="min-h-screen bg-[var(--color-cream)] flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-lg">

        {/* Success icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-[rgba(122,140,110,0.15)] flex items-center justify-center">
            <CheckCircle2 size={36} className="text-[var(--color-sage)]" strokeWidth={1.5} />
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <span className="eyebrow justify-center">Reservation Confirmed</span>
          <h1 className="font-display text-4xl text-[var(--color-bark)] mt-2 mb-3">
            You&apos;re all set,<br />
            <em className="italic">{bookingDetails.guestName.split(' ')[0]}.</em>
          </h1>
          <p className="font-serif text-[var(--color-stone)] leading-relaxed">
            A confirmation has been sent to{' '}
            <span className="text-[var(--color-bark)] font-500">{bookingDetails.guestEmail}</span>.
            We can&apos;t wait to welcome you.
          </p>
        </div>

        {/* Booking summary card */}
        <div className="bg-white rounded-2xl shadow-[var(--shadow-warm-lg)] border border-[var(--color-parchment-dark)] overflow-hidden mb-6">

          {/* Card header */}
          <div className="bg-[var(--color-bark)] px-6 py-4 flex items-center justify-between">
            <div>
              <p className="font-sans text-[0.65rem] font-600 tracking-[0.15em] uppercase text-[rgba(245,240,232,0.6)] mb-0.5">
                Reservation
              </p>
              <p className="font-display text-xl text-[var(--color-cream)]">
                #{bookingDetails.bookingId}
              </p>
            </div>
            <div className="text-right">
              <p className="font-sans text-[0.65rem] text-[rgba(245,240,232,0.6)] uppercase tracking-wide mb-0.5">
                Total Paid
              </p>
              <p className="font-display text-2xl text-[var(--color-gold-light)]">
                {formatPrice(bookingDetails.totalPrice)}
              </p>
            </div>
          </div>

          {/* Card body */}
          <div className="px-6 py-5 space-y-4">
            <div>
              <p className="font-sans text-xs text-[var(--color-stone)] uppercase tracking-wide mb-1">
                Room
              </p>
              <p className="font-display text-xl text-[var(--color-bark)]">
                {bookingDetails.roomName}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div>
                <p className="font-sans text-xs text-[var(--color-stone)] uppercase tracking-wide mb-1">
                  Check-in
                </p>
                <p className="font-sans text-sm font-600 text-[var(--color-bark)]">
                  {bookingDetails.checkIn ? formatDisplayDate(bookingDetails.checkIn) : '—'}
                </p>
                <p className="font-sans text-xs text-[var(--color-stone)]">From 3:00 PM</p>
              </div>
              <div>
                <p className="font-sans text-xs text-[var(--color-stone)] uppercase tracking-wide mb-1">
                  Check-out
                </p>
                <p className="font-sans text-sm font-600 text-[var(--color-bark)]">
                  {bookingDetails.checkOut ? formatDisplayDate(bookingDetails.checkOut) : '—'}
                </p>
                <p className="font-sans text-xs text-[var(--color-stone)]">By 11:00 AM</p>
              </div>
            </div>

            <div className="pt-1">
              <p className="font-sans text-xs text-[var(--color-stone)] uppercase tracking-wide mb-1">
                Guests
              </p>
              <p className="font-sans text-sm text-[var(--color-bark)]">
                {bookingDetails.guests} {bookingDetails.guests === 1 ? 'Guest' : 'Guests'} ·{' '}
                {bookingDetails.nights} {bookingDetails.nights === 1 ? 'Night' : 'Nights'}
              </p>
            </div>
          </div>
        </div>

        {/* What's next */}
        <div className="bg-[var(--color-parchment)] rounded-xl border border-[var(--color-parchment-dark)] p-5 mb-6">
          <h2 className="font-sans text-xs font-600 tracking-[0.15em] uppercase text-[var(--color-sage-dark)] mb-3">
            What Happens Next
          </h2>
          <ul className="space-y-2.5">
            {[
              'Check your inbox — a full confirmation is on its way',
              'We\'ll send directions and check-in details closer to your arrival',
              'Feel free to reach out with any questions or special requests',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="shrink-0 w-5 h-5 rounded-full bg-[var(--color-sage)] text-white flex items-center justify-center font-sans text-[0.65rem] font-600 mt-0.5">
                  {i + 1}
                </span>
                <span className="font-sans text-sm text-[var(--color-bark-light)] leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <a
            href={`mailto:${BNB_EMAIL}`}
            className="flex items-center gap-2 font-sans text-sm text-[var(--color-stone)] hover:text-[var(--color-bark)] transition-colors"
          >
            <Mail size={15} className="text-[var(--color-sage)]" />
            {BNB_EMAIL}
          </a>
          <span className="hidden sm:block text-[var(--color-stone-light)]">·</span>
          <a
            href={`tel:${BNB_PHONE}`}
            className="flex items-center gap-2 font-sans text-sm text-[var(--color-stone)] hover:text-[var(--color-bark)] transition-colors"
          >
            <Phone size={15} className="text-[var(--color-sage)]" />
            {BNB_PHONE}
          </a>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/things-to-do" className="btn btn-secondary btn-sm">
            <CalendarDays size={14} />
            Plan Your Stay
          </Link>
          <Link href="/" className="btn btn-primary btn-sm">
            Back to Home
            <ArrowRight size={14} />
          </Link>
        </div>

      </div>
    </div>
  );
}

// ─── Fallback if session can't be verified ────────────────────────────────────

function GenericSuccess() {
  return (
    <div className="min-h-screen bg-[var(--color-cream)] flex items-center justify-center px-4 py-20">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-full bg-[rgba(122,140,110,0.15)] flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={36} className="text-[var(--color-sage)]" strokeWidth={1.5} />
        </div>
        <h1 className="font-display text-4xl text-[var(--color-bark)] mb-3">
          Booking Received
        </h1>
        <p className="font-serif text-[var(--color-stone)] leading-relaxed mb-8">
          Thank you for your reservation. Check your inbox for a confirmation email.
          If you have any questions, please don&apos;t hesitate to contact us.
        </p>
        <Link href="/" className="btn btn-primary">
          Return Home
        </Link>
      </div>
    </div>
  );
}