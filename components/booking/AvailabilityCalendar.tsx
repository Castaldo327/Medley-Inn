'use client';

// ════════════════════════════════════════════════════════════════════════════
// AVAILABILITY CALENDAR COMPONENT
// A date-range picker that disables already-booked dates.
// Wraps react-day-picker with our design system styles.
// ════════════════════════════════════════════════════════════════════════════

import { useCallback } from 'react';
import { DayPicker, type DateRange } from 'react-day-picker';
import { parseISO, isBefore, startOfDay } from 'date-fns';
import { Loader2 } from 'lucide-react';
import type { BookingDates } from '@/hooks/useBooking';
import 'react-day-picker/dist/style.css';

interface AvailabilityCalendarProps {
  dates:       BookingDates;
  bookedDates: string[];
  isLoading:   boolean;
  onChange:    (dates: BookingDates) => void;
}

export default function AvailabilityCalendar({
  dates,
  bookedDates,
  isLoading,
  onChange,
}: AvailabilityCalendarProps) {
  const today = startOfDay(new Date());

  // Convert booked date strings to Date objects for the picker
  const disabledDays = useCallback(() => {
    const booked = bookedDates.map((d) => startOfDay(parseISO(d)));
    return [
      { before: today }, // Disable past dates
      ...booked,
    ];
  }, [bookedDates, today])();

  function handleSelect(range: DateRange | undefined) {
    if (!range) {
      onChange({ checkIn: null, checkOut: null });
      return;
    }

    // If the selected range overlaps a booked date, clear it
    if (range.from && range.to) {
      const hasConflict = bookedDates.some((d) => {
        const booked = startOfDay(parseISO(d));
        return !isBefore(booked, range.from!) && isBefore(booked, range.to!);
      });

      if (hasConflict) {
        // Reset to just the from date so user can pick again
        onChange({ checkIn: range.from, checkOut: null });
        return;
      }
    }

    onChange({
      checkIn:  range.from ?? null,
      checkOut: range.to   ?? null,
    });
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 size={24} className="animate-spin text-[var(--color-sage)]" />
        <span className="ml-2 font-sans text-sm text-[var(--color-stone)]">
          Checking availability…
        </span>
      </div>
    );
  }

  return (
    <div className="rdp-wrapper">
      <DayPicker
        mode="range"
        selected={{
          from: dates.checkIn  ?? undefined,
          to:   dates.checkOut ?? undefined,
        }}
        onSelect={handleSelect}
        disabled={disabledDays}
        numberOfMonths={2}
        pagedNavigation
        showOutsideDays={false}
        fromDate={today}
        modifiersClassNames={{
          selected:     'rdp-day_selected',
          range_start:  'rdp-day_range_start',
          range_end:    'rdp-day_range_end',
          range_middle: 'rdp-day_range_middle',
          disabled:     'rdp-day_disabled',
          today:        'rdp-day_today',
        }}
        styles={{
          root: { width: '100%' },
          months: { gap: '1rem', justifyContent: 'center' },
        }}
      />
      {bookedDates.length > 0 && (
        <p className="text-center font-sans text-xs text-[var(--color-stone)] mt-2">
          <span className="inline-block w-3 h-3 rounded-full bg-[var(--color-parchment-dark)] mr-1.5 align-middle opacity-50" />
          Greyed dates are already booked
        </p>
      )}
    </div>
  );
}