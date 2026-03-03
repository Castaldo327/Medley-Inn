// ════════════════════════════════════════════════════════════════════════════
// POST /api/checkout
//
// 1. Validates the booking request
// 2. Checks room availability for the requested dates
// 3. Creates a Stripe Checkout session
// 4. Creates a pending booking record in Supabase
// 5. Returns the Stripe session URL for redirect
// ════════════════════════════════════════════════════════════════════════════

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { stripe } from '@/lib/stripe';
import { isRangeAvailable, createBooking } from '@/lib/bookings';
import { getRoomById } from '@/data/rooms';
import { getNights, toCents, validateDateRange } from '@/lib/utils';

// ─── Request validation schema ────────────────────────────────────────────────

const checkoutSchema = z.object({
  roomId:          z.string().min(1),
  checkIn:         z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format'),
  checkOut:        z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format'),
  guests:          z.number().int().min(1).max(10),
  guestName:       z.string().min(2).max(100),
  guestEmail:      z.string().email(),
  guestPhone:      z.string().min(7).max(20),
  specialRequests: z.string().max(500).optional(),
});

// ─── Handler ──────────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    // 1. Parse + validate request body
    const body = await req.json();
    const parsed = checkoutSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid booking data', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const checkInDate  = new Date(data.checkIn);
    const checkOutDate = new Date(data.checkOut);

    // 2. Validate date range
    const dateValidation = validateDateRange(checkInDate, checkOutDate);
    if (!dateValidation.valid) {
      return NextResponse.json(
        { success: false, error: dateValidation.error },
        { status: 400 }
      );
    }

    // 3. Verify room exists and is available
    const room = getRoomById(data.roomId);
    if (!room || !room.available) {
      return NextResponse.json(
        { success: false, error: 'Room not found or unavailable' },
        { status: 404 }
      );
    }

    if (data.guests > room.maxGuests) {
      return NextResponse.json(
        { success: false, error: `This room accommodates a maximum of ${room.maxGuests} guests` },
        { status: 400 }
      );
    }

    // 4. Check availability in database
    const available = await isRangeAvailable(data.roomId, checkInDate, checkOutDate);
    if (!available) {
      return NextResponse.json(
        { success: false, error: 'Sorry, this room is no longer available for those dates' },
        { status: 409 }
      );
    }

    // 5. Calculate total
    const nights      = getNights(checkInDate, checkOutDate);
    const totalPrice  = room.pricePerNight * nights;
    const siteUrl     = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

    // 6. Create Stripe Checkout session
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],

      line_items: [
        {
          price_data: {
            currency: 'usd',
            unit_amount: toCents(room.pricePerNight),
            product_data: {
              name: `${room.name} — ${nights} night${nights !== 1 ? 's' : ''}`,
              description: `Check-in: ${data.checkIn} · Check-out: ${data.checkOut} · ${data.guests} guest${data.guests !== 1 ? 's' : ''}`,
              images: room.images[0]?.src.startsWith('https://')
                ? [room.images[0].src]
                : [],
            },
            // Charge per night × quantity = nights
          },
          quantity: nights,
        },
      ],

      customer_email: data.guestEmail,

      metadata: {
        roomId:          data.roomId,
        roomName:        room.name,
        guestName:       data.guestName,
        guestEmail:      data.guestEmail,
        guestPhone:      data.guestPhone,
        checkIn:         data.checkIn,
        checkOut:        data.checkOut,
        nights:          String(nights),
        guests:          String(data.guests),
        totalPrice:      String(totalPrice),
        specialRequests: data.specialRequests ?? '',
      },

      success_url: `${siteUrl}/booking/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url:  `${siteUrl}/rooms/${data.roomId}?cancelled=true`,

      expires_at: Math.floor(Date.now() / 1000) + 30 * 60, // 30 min to complete
    });

    // 7. Create pending booking record in Supabase
    await createBooking(
      {
        roomId:          data.roomId,
        checkIn:         checkInDate,
        checkOut:        checkOutDate,
        guests:          data.guests,
        guestName:       data.guestName,
        guestEmail:      data.guestEmail,
        guestPhone:      data.guestPhone,
        specialRequests: data.specialRequests,
      },
      totalPrice,
      session.id
    );

    // 8. Return session URL
    return NextResponse.json({
      success: true,
      data: { sessionId: session.id, url: session.url },
    });

  } catch (err) {
    console.error('[/api/checkout] Error:', err);
    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}