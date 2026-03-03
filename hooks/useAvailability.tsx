'use client';

// ════════════════════════════════════════════════════════════════════════════
// useAvailability hook
// Fetches booked dates for a room and returns them for the calendar.
// ════════════════════════════════════════════════════════════════════════════

import { useState, useEffect, useCallback } from 'react';

interface UseAvailabilityResult {
  bookedDates:  string[];
  isLoading:    boolean;
  error:        string | null;
  refresh:      () => void;
}

export function useAvailability(roomId: string): UseAvailabilityResult {
  const [bookedDates, setBookedDates] = useState<string[]>([]);
  const [isLoading,   setIsLoading]   = useState(true);
  const [error,       setError]       = useState<string | null>(null);
  const [tick,        setTick]        = useState(0);

  const refresh = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    if (!roomId) return;

    let cancelled = false;
    setIsLoading(true);
    setError(null);

    fetch(`/api/availability?roomId=${encodeURIComponent(roomId)}`)
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        if (data.success) {
          setBookedDates(data.data.bookedDates);
        } else {
          setError(data.error ?? 'Failed to load availability');
        }
      })
      .catch(() => {
        if (!cancelled) setError('Unable to check availability. Please try again.');
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => { cancelled = true; };
  }, [roomId, tick]);

  return { bookedDates, isLoading, error, refresh };
}