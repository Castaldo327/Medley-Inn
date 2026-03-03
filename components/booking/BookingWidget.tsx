'use client';

// ════════════════════════════════════════════════════════════════════════════
// BOOKING WIDGET
// Self-contained sidebar widget for the room detail page.
// Manages the full booking flow: dates → guest details → Stripe redirect.
// Uses useBooking for all state; child components are purely presentational.
// ════════════════════════════════════════════════════════════════════════════

import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import type { Room } from '@/types';
import { useBooking } from '@/hooks/useBooking';
import AvailabilityCalendar from './AvailabilityCalendar';
import BookingSummary from './BookingSummary';
import GuestDetailsForm from './GuestDetailsForm';

interface BookingWidgetProps {
  room: Room;
}

export default function BookingWidget({ room }: BookingWidgetProps) {
  const [bookedDates, setBookedDates] = useState<string[]>([]);
  const [isLoadingDates, setIsLoadingDates] = useState(true);

  const {
    step,
    dates,
    guestDetails,
    isSubmitting,
    nights,
    totalPrice,
    canProceed,
    setDates,
    setGuestDetails,
    goToDetails,
    goBackToDates,
    submitBooking,
  } = useBooking({ room });

  // ── Fetch booked dates ──────────────────────────────────────────────────

  useEffect(() => {
    async function fetchAvailability() {
      try {
        const res  = await fetch(`/api/availability?roomId=${room.id}`);
        const data = await res.json();
        if (data.success) setBookedDates(data.data ?? []);
      } catch {
        // Non-critical — calendar stays fully open if fetch fails
      } finally {
        setIsLoadingDates(false);
      }
    }

    fetchAvailability();
  }, [room.id]);

  // ── Redirecting overlay ─────────────────────────────────────────────────

  if (step === 'redirecting') {
    return (
      <div className="bg-white rounded-2xl shadow-[var(--shadow-warm)] border border-[var(--color-parchment-dark)] p-8 flex flex-col items-center justify-center gap-4 min-h-[200px]">
        <Loader2 size={28} className="animate-spin text-[var(--color-sage)]" />
        <p className="font-sans text-sm text-[var(--color-stone)] text-center">
          Redirecting to secure checkout…
        </p>
      </div>
    );
  }

  // ── Guest details step ──────────────────────────────────────────────────

  if (step === 'details') {
    return (
      <div className="bg-white rounded-2xl shadow-[var(--shadow-warm)] border border-[var(--color-parchment-dark)] p-6">
        <GuestDetailsForm
          room={room}
          dates={dates}
          nights={nights}
          total={totalPrice}
          details={guestDetails}
          isSubmitting={isSubmitting}
          onChange={setGuestDetails}
          onBack={goBackToDates}
          onSubmit={submitBooking}
        />
      </div>
    );
  }

  // ── Date selection step (default) ───────────────────────────────────────

  return (
    <div className="bg-white rounded-2xl shadow-[var(--shadow-warm)] border border-[var(--color-parchment-dark)] overflow-hidden">

      {/* Widget header */}
      <div className="px-6 pt-6 pb-4 border-b border-[var(--color-parchment-dark)]">
        <div className="flex items-baseline justify-between">
          <span className="font-display text-2xl text-[var(--color-bark)]">
            Book This Room
          </span>
        </div>
        <p className="font-sans text-xs text-[var(--color-stone)] mt-1">
          Select your dates to check availability and pricing.
        </p>
      </div>

      {/* Calendar */}
      <div className="px-4 py-5 border-b border-[var(--color-parchment-dark)]">
        <AvailabilityCalendar
          dates={dates}
          bookedDates={bookedDates}
          isLoading={isLoadingDates}
          onChange={setDates}
        />
      </div>

      {/* Pricing summary */}
      <div className="px-6 py-5 border-b border-[var(--color-parchment-dark)]">
        <BookingSummary
          room={room}
          dates={dates}
          nights={nights}
          total={totalPrice}
        />
      </div>

      {/* CTA */}
      <div className="px-6 py-5">
        <button
          type="button"
          onClick={goToDetails}
          disabled={!canProceed}
          className="btn btn-gold w-full justify-center"
        >
          Continue to Guest Details
        </button>
        {!canProceed && (
          <p className="font-sans text-xs text-[var(--color-stone)] text-center mt-2">
            Please select valid check-in and check-out dates.
          </p>
        )}
      </div>

    </div>
  );
}
