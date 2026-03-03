'use client';

// ════════════════════════════════════════════════════════════════════════════
// useBooking hook
// Manages the multi-step booking state:
//   1. Date + guest selection
//   2. Guest info form
//   3. Stripe Checkout redirect
//
// Returns everything the BookingWidget and BookingModal need.
// ════════════════════════════════════════════════════════════════════════════

import { useState, useCallback, useMemo } from 'react';
import { toast } from 'sonner';
import { getNights, calculateTotal, toISODate, validateDateRange } from '@/lib/utils';
import type { Room } from '@/types';

export type BookingStep = 'dates' | 'details' | 'redirecting';

export interface BookingDates {
  checkIn:  Date | null;
  checkOut: Date | null;
}

export interface GuestDetails {
  guestName:       string;
  guestEmail:      string;
  guestPhone:      string;
  guests:          number;
  specialRequests: string;
}

interface UseBookingOptions {
  room: Room;
  onSuccess?: () => void;
}

interface UseBookingResult {
  // State
  step:         BookingStep;
  dates:        BookingDates;
  guestDetails: GuestDetails;
  isSubmitting: boolean;

  // Computed
  nights:     number;
  totalPrice: number;
  canProceed: boolean;

  // Actions
  setDates:        (dates: BookingDates) => void;
  setGuestDetails: (details: Partial<GuestDetails>) => void;
  goToDetails:     () => void;
  goBackToDates:   () => void;
  submitBooking:   () => Promise<void>;
  reset:           () => void;
}

const DEFAULT_GUEST_DETAILS: GuestDetails = {
  guestName:       '',
  guestEmail:      '',
  guestPhone:      '',
  guests:          2,
  specialRequests: '',
};

export function useBooking({ room }: UseBookingOptions): UseBookingResult {
  const [step,         setStep]         = useState<BookingStep>('dates');
  const [dates,        setDatesState]   = useState<BookingDates>({ checkIn: null, checkOut: null });
  const [guestDetails, setGuestState]   = useState<GuestDetails>(DEFAULT_GUEST_DETAILS);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ── Computed values ────────────────────────────────────────────────────────

  const nights = useMemo(() => {
    if (!dates.checkIn || !dates.checkOut) return 0;
    return getNights(dates.checkIn, dates.checkOut);
  }, [dates]);

  const totalPrice = useMemo(
    () => calculateTotal(room.pricePerNight, nights),
    [room.pricePerNight, nights]
  );

  const canProceed = useMemo(() => {
    if (!dates.checkIn || !dates.checkOut) return false;
    const validation = validateDateRange(dates.checkIn, dates.checkOut);
    return validation.valid && nights > 0;
  }, [dates, nights]);

  // ── Actions ────────────────────────────────────────────────────────────────

  const setDates = useCallback((newDates: BookingDates) => {
    setDatesState(newDates);
  }, []);

  const setGuestDetails = useCallback((partial: Partial<GuestDetails>) => {
    setGuestState((prev) => ({ ...prev, ...partial }));
  }, []);

  const goToDetails = useCallback(() => {
    if (!canProceed) {
      toast.error('Please select valid check-in and check-out dates.');
      return;
    }
    setStep('details');
  }, [canProceed]);

  const goBackToDates = useCallback(() => {
    setStep('dates');
  }, []);

  const submitBooking = useCallback(async () => {
    if (!dates.checkIn || !dates.checkOut) return;

    // Basic client-side validation
    if (!guestDetails.guestName.trim()) {
      toast.error('Please enter your full name.');
      return;
    }
    if (!guestDetails.guestEmail.trim() || !guestDetails.guestEmail.includes('@')) {
      toast.error('Please enter a valid email address.');
      return;
    }
    if (!guestDetails.guestPhone.trim()) {
      toast.error('Please enter a phone number.');
      return;
    }

    setIsSubmitting(true);
    setStep('redirecting');

    try {
      const res = await fetch('/api/checkout', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roomId:          room.id,
          checkIn:         toISODate(dates.checkIn),
          checkOut:        toISODate(dates.checkOut),
          guests:          guestDetails.guests,
          guestName:       guestDetails.guestName,
          guestEmail:      guestDetails.guestEmail,
          guestPhone:      guestDetails.guestPhone,
          specialRequests: guestDetails.specialRequests,
        }),
      });

      const data = await res.json();

      if (!data.success) {
        throw new Error(data.error ?? 'Booking failed');
      }

      // Redirect to Stripe Checkout
      window.location.href = data.data.url;

    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      toast.error(message);
      setStep('details'); // Step back so user can retry
      setIsSubmitting(false);
    }
  }, [dates, guestDetails, room.id]);

  const reset = useCallback(() => {
    setStep('dates');
    setDatesState({ checkIn: null, checkOut: null });
    setGuestState(DEFAULT_GUEST_DETAILS);
    setIsSubmitting(false);
  }, []);

  return {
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
    reset,
  };
}