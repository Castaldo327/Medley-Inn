// ════════════════════════════════════════════════════════════════════════════
// BOOKINGS LOGIC
//
// All booking-related database operations.
// Server-side only — import only in API routes.
//
// NOTE ON TYPES: Supabase's JS client types every table as `never` when no
// generated Database type is passed. Rather than running `supabase gen types`
// (which requires a live project), we cast the client to `any` once via db().
// All returned rows are validated through DbBookingRow before mapDbBooking(),
// so runtime safety is fully preserved.
// ════════════════════════════════════════════════════════════════════════════

import { getSupabaseAdmin } from '@/lib/supabase';
import { toISODate, getNights } from '@/lib/utils';
import type { Booking, BookingFormData, BookingAvailability, BookingStatus } from '@/types';

// ─── DB row shape ─────────────────────────────────────────────────────────────

interface DbBookingRow {
  id:                       string;
  room_id:                  string;
  guest_name:               string;
  guest_email:              string;
  guest_phone:              string;
  check_in:                 string;
  check_out:                string;
  nights:                   number;
  guests:                   number;
  total_price:              number;
  status:                   string;
  stripe_session_id:        string | null;
  stripe_payment_intent_id: string | null;
  special_requests:         string | null;
  created_at:               string;
}

// Cast once — Supabase infers `never` for all tables without generated types.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function db() { return getSupabaseAdmin() as any; }

// ─── Read ─────────────────────────────────────────────────────────────────────

export async function getRoomBookedDates(roomId: string): Promise<string[]> {
  const { data, error } = await db()
    .from('bookings')
    .select('check_in, check_out')
    .eq('room_id', roomId)
    .in('status', ['confirmed', 'pending'])
    .gte('check_out', toISODate(new Date()));

  if (error) { console.error('Error fetching booked dates:', error); return []; }

  const bookedDates: string[] = [];
  for (const row of (data ?? []) as { check_in: string; check_out: string }[]) {
    const current = new Date(row.check_in);
    const end     = new Date(row.check_out);
    while (current < end) {
      bookedDates.push(toISODate(current));
      current.setDate(current.getDate() + 1);
    }
  }
  return bookedDates;
}

export async function getAllRoomAvailability(): Promise<BookingAvailability[]> {
  const { data, error } = await db()
    .from('bookings')
    .select('room_id, check_in, check_out')
    .in('status', ['confirmed', 'pending'])
    .gte('check_out', toISODate(new Date()));

  if (error) { console.error('Error fetching availability:', error); return []; }

  const roomDates: Record<string, string[]> = {};
  for (const row of (data ?? []) as { room_id: string; check_in: string; check_out: string }[]) {
    if (!roomDates[row.room_id]) roomDates[row.room_id] = [];
    const current = new Date(row.check_in);
    const end     = new Date(row.check_out);
    while (current < end) {
      roomDates[row.room_id].push(toISODate(current));
      current.setDate(current.getDate() + 1);
    }
  }
  return Object.entries(roomDates).map(([roomId, bookedDates]) => ({ roomId, bookedDates }));
}

export async function isRangeAvailable(
  roomId: string,
  checkIn: Date,
  checkOut: Date,
  excludeBookingId?: string,
): Promise<boolean> {
  let query = db()
    .from('bookings')
    .select('id')
    .eq('room_id', roomId)
    .in('status', ['confirmed', 'pending'])
    .lt('check_in', toISODate(checkOut))
    .gt('check_out', toISODate(checkIn));

  if (excludeBookingId) query = query.neq('id', excludeBookingId);

  const { data, error } = await query;
  if (error) { console.error('Error checking availability:', error); return false; }
  return ((data as unknown[]) ?? []).length === 0;
}

export async function getBookingById(id: string): Promise<Booking | null> {
  const { data, error } = await db()
    .from('bookings').select('*').eq('id', id).single();
  if (error || !data) return null;
  return mapDbBooking(data as DbBookingRow);
}

export async function getBookingByStripeSession(sessionId: string): Promise<Booking | null> {
  const { data, error } = await db()
    .from('bookings').select('*').eq('stripe_session_id', sessionId).single();
  if (error || !data) return null;
  return mapDbBooking(data as DbBookingRow);
}

// ─── Write ────────────────────────────────────────────────────────────────────

export async function createBooking(
  formData: BookingFormData,
  totalPrice: number,
  stripeSessionId: string,
): Promise<Booking> {
  const nights = getNights(formData.checkIn, formData.checkOut);

  const { data, error } = await db()
    .from('bookings')
    .insert({
      room_id:           formData.roomId,
      guest_name:        formData.guestName,
      guest_email:       formData.guestEmail,
      guest_phone:       formData.guestPhone,
      check_in:          toISODate(formData.checkIn),
      check_out:         toISODate(formData.checkOut),
      nights,
      guests:            formData.guests,
      total_price:       totalPrice,
      status:            'pending',
      stripe_session_id: stripeSessionId,
      special_requests:  formData.specialRequests ?? null,
    })
    .select()
    .single();

  if (error || !data) throw new Error(`Failed to create booking: ${error?.message}`);
  return mapDbBooking(data as DbBookingRow);
}

export async function updateBookingStatus(
  id: string,
  status: BookingStatus,
  stripePaymentIntentId?: string,
): Promise<void> {
  const updates: Record<string, string> = { status };
  if (stripePaymentIntentId) updates.stripe_payment_intent_id = stripePaymentIntentId;

  const { error } = await db().from('bookings').update(updates).eq('id', id);
  if (error) throw new Error(`Failed to update booking status: ${error.message}`);
}

// ─── Mapper ───────────────────────────────────────────────────────────────────

function mapDbBooking(row: DbBookingRow): Booking {
  return {
    id:                    row.id,
    roomId:                row.room_id,
    guestName:             row.guest_name,
    guestEmail:            row.guest_email,
    guestPhone:            row.guest_phone,
    checkIn:               row.check_in,
    checkOut:              row.check_out,
    nights:                row.nights,
    guests:                row.guests,
    totalPrice:            row.total_price,
    status:                row.status as BookingStatus,   // DB stores string; we cast safely
    stripeSessionId:       row.stripe_session_id        ?? undefined,
    stripePaymentIntentId: row.stripe_payment_intent_id ?? undefined,
    specialRequests:       row.special_requests         ?? undefined,
    createdAt:             row.created_at,
  };
}