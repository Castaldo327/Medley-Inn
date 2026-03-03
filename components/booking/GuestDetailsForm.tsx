'use client';

// ════════════════════════════════════════════════════════════════════════════
// GUEST DETAILS FORM
// Step 2 of the booking flow. Collects guest contact info.
// ════════════════════════════════════════════════════════════════════════════

import { Users, ChevronLeft, Lock } from 'lucide-react';
import { formatPrice, formatDisplayDate } from '@/lib/utils';
import type { Room } from '@/types';
import type { GuestDetails, BookingDates } from '@/hooks/useBooking';

interface GuestDetailsFormProps {
  room:         Room;
  dates:        BookingDates;
  nights:       number;
  total:        number;
  details:      GuestDetails;
  isSubmitting: boolean;
  onChange:     (partial: Partial<GuestDetails>) => void;
  onBack:       () => void;
  onSubmit:     () => void;
}

export default function GuestDetailsForm({
  room,
  dates,
  nights,
  total,
  details,
  isSubmitting,
  onChange,
  onBack,
  onSubmit,
}: GuestDetailsFormProps) {
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit();
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Stay summary bar */}
      <div className="bg-[var(--color-parchment)] rounded-lg px-5 py-4 mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-sans text-xs text-[var(--color-stone)] uppercase tracking-wide mb-0.5">
            Your Stay
          </p>
          <p className="font-sans text-sm font-600 text-[var(--color-bark)]">
            {room.name}
          </p>
          <p className="font-sans text-xs text-[var(--color-stone)]">
            {dates.checkIn  ? formatDisplayDate(dates.checkIn)  : ''} →{' '}
            {dates.checkOut ? formatDisplayDate(dates.checkOut) : ''} · {nights} night{nights !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="text-right">
          <p className="font-display text-2xl text-[var(--color-bark)]">
            {formatPrice(total)}
          </p>
          <p className="font-sans text-xs text-[var(--color-stone)]">+ taxes</p>
        </div>
      </div>

      {/* Guest count */}
      <div className="mb-5">
        <label htmlFor="guests" className="label">
          Number of Guests
        </label>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onChange({ guests: Math.max(1, details.guests - 1) })}
            className="w-9 h-9 rounded-full border-1.5 border-[var(--color-parchment-dark)] flex items-center justify-center text-[var(--color-bark)] hover:bg-[var(--color-parchment)] transition-colors font-sans text-lg"
            aria-label="Decrease guests"
          >
            −
          </button>
          <div className="flex items-center gap-2 flex-1 justify-center">
            <Users size={16} className="text-[var(--color-sage)]" />
            <span className="font-sans font-600 text-[var(--color-bark)] text-lg min-w-[1.5rem] text-center">
              {details.guests}
            </span>
            <span className="font-sans text-sm text-[var(--color-stone)]">
              {details.guests === 1 ? 'Guest' : 'Guests'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onChange({ guests: Math.min(room.maxGuests, details.guests + 1) })}
            className="w-9 h-9 rounded-full border border-[var(--color-parchment-dark)] flex items-center justify-center text-[var(--color-bark)] hover:bg-[var(--color-parchment)] transition-colors font-sans text-lg"
            aria-label="Increase guests"
          >
            +
          </button>
        </div>
        <p className="font-sans text-xs text-[var(--color-stone)] text-center mt-1.5">
          Max {room.maxGuests} guests for this room
        </p>
      </div>

      <div className="h-px bg-[var(--color-parchment-dark)] mb-5" />

      {/* Contact fields */}
      <div className="space-y-4 mb-5">
        <div>
          <label htmlFor="guestName" className="label">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="guestName"
            type="text"
            value={details.guestName}
            onChange={(e) => onChange({ guestName: e.target.value })}
            placeholder="Jane Smith"
            className="input"
            required
            autoComplete="name"
          />
        </div>

        <div>
          <label htmlFor="guestEmail" className="label">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="guestEmail"
            type="email"
            value={details.guestEmail}
            onChange={(e) => onChange({ guestEmail: e.target.value })}
            placeholder="jane@example.com"
            className="input"
            required
            autoComplete="email"
          />
          <p className="font-sans text-xs text-[var(--color-stone)] mt-1">
            Your confirmation will be sent here
          </p>
        </div>

        <div>
          <label htmlFor="guestPhone" className="label">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            id="guestPhone"
            type="tel"
            value={details.guestPhone}
            onChange={(e) => onChange({ guestPhone: e.target.value })}
            placeholder="(802) 555-0100"
            className="input"
            required
            autoComplete="tel"
          />
        </div>

        <div>
          <label htmlFor="specialRequests" className="label">
            Special Requests
            <span className="font-sans text-xs text-[var(--color-stone)] normal-case tracking-normal ml-1">
              (optional)
            </span>
          </label>
          <textarea
            id="specialRequests"
            value={details.specialRequests}
            onChange={(e) => onChange({ specialRequests: e.target.value })}
            placeholder="Dietary requirements, celebration, late arrival, accessibility needs…"
            rows={3}
            className="input resize-none"
            maxLength={500}
          />
          <p className="font-sans text-xs text-[var(--color-stone)] text-right mt-0.5">
            {details.specialRequests.length}/500
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-gold w-full justify-center"
        >
          {isSubmitting ? (
            <>
              <span className="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
              Redirecting to payment…
            </>
          ) : (
            <>
              <Lock size={14} />
              Continue to Secure Payment
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="btn btn-secondary w-full justify-center"
        >
          <ChevronLeft size={15} />
          Back to Dates
        </button>
      </div>

      {/* Trust badges */}
      <div className="flex items-center justify-center gap-4 mt-4">
        <span className="flex items-center gap-1 font-sans text-xs text-[var(--color-stone)]">
          <Lock size={11} />
          Secure checkout via Stripe
        </span>
        <span className="font-sans text-xs text-[var(--color-stone-light)]">·</span>
        <span className="font-sans text-xs text-[var(--color-stone)]">
          No card stored by us
        </span>
      </div>
    </form>
  );
}