// ════════════════════════════════════════════════════════════════════════════
// BOOKING SUMMARY COMPONENT
// Shows a price breakdown: per night × nights = total.
// Used inside BookingWidget sidebar and the details step of the modal.
// ════════════════════════════════════════════════════════════════════════════

import { formatPrice, formatDisplayDate } from '@/lib/utils';
import type { Room } from '@/types';
import type { BookingDates } from '@/hooks/useBooking';

interface BookingSummaryProps {
  room:    Room;
  dates:   BookingDates;
  nights:  number;
  total:   number;
  compact?: boolean;
}

export default function BookingSummary({
  room,
  dates,
  nights,
  total,
  compact = false,
}: BookingSummaryProps) {
  const hasSelection = dates.checkIn && dates.checkOut && nights > 0;

  if (!hasSelection) {
    return (
      <div className="text-center py-6">
        <p className="font-sans text-sm text-[var(--color-stone)]">
          Select your dates to see pricing
        </p>
      </div>
    );
  }

  const taxRate    = 0.09; // Vermont rooms & meals tax — TODO: verify current rate
  const taxAmount  = total * taxRate;
  const grandTotal = total + taxAmount;

  return (
    <div className="space-y-3">
      {/* Date range */}
      {!compact && (
        <div className="flex items-center justify-between py-3 border-b border-[var(--color-parchment-dark)]">
          <div className="text-center flex-1">
            <p className="font-sans text-[0.65rem] font-600 tracking-[0.1em] uppercase text-[var(--color-stone)] mb-0.5">
              Check-in
            </p>
            <p className="font-display text-lg text-[var(--color-bark)]">
              {formatDisplayDate(dates.checkIn!)}
            </p>
            <p className="font-sans text-xs text-[var(--color-stone)]">
              {room.checkInTime}
            </p>
          </div>
          <div className="font-sans text-xs text-[var(--color-stone-light)] px-2">
            →
          </div>
          <div className="text-center flex-1">
            <p className="font-sans text-[0.65rem] font-600 tracking-[0.1em] uppercase text-[var(--color-stone)] mb-0.5">
              Check-out
            </p>
            <p className="font-display text-lg text-[var(--color-bark)]">
              {formatDisplayDate(dates.checkOut!)}
            </p>
            <p className="font-sans text-xs text-[var(--color-stone)]">
              {room.checkOutTime}
            </p>
          </div>
        </div>
      )}

      {/* Line items */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="font-sans text-sm text-[var(--color-bark-light)]">
            {formatPrice(room.pricePerNight)} &times; {nights} night{nights !== 1 ? 's' : ''}
          </span>
          <span className="font-sans text-sm text-[var(--color-bark)]">
            {formatPrice(total)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="font-sans text-sm text-[var(--color-stone)]">
            Taxes &amp; fees
            <span className="text-xs ml-1 opacity-70">(~9%)</span>
          </span>
          <span className="font-sans text-sm text-[var(--color-bark-light)]">
            {formatPrice(taxAmount)}
          </span>
        </div>
      </div>

      {/* Total */}
      <div className="flex items-center justify-between pt-3 border-t border-[var(--color-parchment-dark)]">
        <span className="font-sans text-sm font-600 text-[var(--color-bark)]">
          Total
        </span>
        <div className="text-right">
          <span className="font-display text-2xl text-[var(--color-bark)]">
            {formatPrice(grandTotal)}
          </span>
          <p className="font-sans text-[0.65rem] text-[var(--color-stone)]">
            USD
          </p>
        </div>
      </div>

      {/* Cancellation note */}
      {!compact && (
        <p className="font-sans text-xs text-[var(--color-stone)] text-center pt-1">
          Free cancellation up to 7 days before check-in
        </p>
      )}
    </div>
  );
}