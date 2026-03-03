// ════════════════════════════════════════════════════════════════════════════
// UTILITY FUNCTIONS
// ════════════════════════════════════════════════════════════════════════════

import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { differenceInCalendarDays, format, parseISO, isValid } from 'date-fns';

// ─── Tailwind class merging ───────────────────────────────────────────────────

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ─── Date helpers ─────────────────────────────────────────────────────────────

/**
 * Returns the number of nights between two dates.
 * Returns 0 if dates are invalid or check-out is before check-in.
 */
export function getNights(checkIn: Date, checkOut: Date): number {
  const nights = differenceInCalendarDays(checkOut, checkIn);
  return Math.max(0, nights);
}

/**
 * Formats a Date to "YYYY-MM-DD" for storage and API use.
 */
export function toISODate(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

/**
 * Formats a date string or Date for display.
 * e.g. "September 14, 2024"
 */
export function formatDisplayDate(date: Date | string): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  if (!isValid(d)) return '';
  return format(d, 'MMMM d, yyyy');
}

/**
 * Formats a date string or Date as short form.
 * e.g. "Sep 14"
 */
export function formatShortDate(date: Date | string): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  if (!isValid(d)) return '';
  return format(d, 'MMM d');
}

/**
 * Checks if a date string (YYYY-MM-DD) is in an array of booked dates.
 */
export function isDateBooked(date: Date, bookedDates: string[]): boolean {
  const dateStr = toISODate(date);
  return bookedDates.includes(dateStr);
}

// ─── Price formatting ─────────────────────────────────────────────────────────

/**
 * Formats a dollar amount for display.
 * e.g. formatPrice(285) → "$285"
 * e.g. formatPrice(285.50) → "$285.50"
 */
export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Calculates the total cost of a stay.
 */
export function calculateTotal(pricePerNight: number, nights: number): number {
  return pricePerNight * nights;
}

/**
 * Converts dollars to cents for Stripe.
 */
export function toCents(dollars: number): number {
  return Math.round(dollars * 100);
}

// ─── String helpers ───────────────────────────────────────────────────────────

/**
 * Converts a slug to a human-readable title.
 * e.g. "maple-suite" → "Maple Suite"
 */
export function slugToTitle(slug: string): string {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Truncates a string to a maximum length, adding "..." if truncated.
 */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - 3) + '...';
}

// ─── Validation helpers ───────────────────────────────────────────────────────

/**
 * Validates that a check-in/check-out range is valid for booking.
 */
export function validateDateRange(
  checkIn: Date,
  checkOut: Date
): { valid: boolean; error?: string } {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (checkIn < today) {
    return { valid: false, error: 'Check-in date cannot be in the past.' };
  }
  if (checkOut <= checkIn) {
    return { valid: false, error: 'Check-out must be after check-in.' };
  }
  const nights = getNights(checkIn, checkOut);
  if (nights < 1) {
    return { valid: false, error: 'Minimum stay is 1 night.' };
  }
  if (nights > 30) {
    return { valid: false, error: 'Maximum stay is 30 nights. Contact us for longer stays.' };
  }
  return { valid: true };
}

// ─── SEO helpers ──────────────────────────────────────────────────────────────

/**
 * Generates a page title with site name appended.
 */
export function pageTitle(title: string): string {
  const siteName = process.env.NEXT_PUBLIC_BNB_NAME ?? 'Vermont Bed & Breakfast';
  return `${title} | ${siteName}`;
}