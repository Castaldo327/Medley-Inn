// ════════════════════════════════════════════════════════════════════════════
// POST /api/webhooks/stripe
//
// Receives events from Stripe and updates booking status accordingly.
// Must be registered in the Stripe dashboard:
//   Dashboard → Developers → Webhooks → Add endpoint
//   URL: https://your-site.vercel.app/api/webhooks/stripe
//   Events: checkout.session.completed, checkout.session.expired
//
// IMPORTANT: This route must NOT use Next.js body parsing — Stripe needs
// the raw request body to verify the signature.
// ════════════════════════════════════════════════════════════════════════════

import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import {
  getBookingByStripeSession,
  updateBookingStatus,
} from '@/lib/bookings';
import { sendBookingConfirmation, sendHostNotification } from '@/lib/email';
import type Stripe from 'stripe';

export const dynamic = 'force-dynamic';

// ─── Handler ──────────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  const body      = await req.text();
  const signature = req.headers.get('stripe-signature');

  if (!signature) {
    return NextResponse.json({ error: 'Missing stripe-signature header' }, { status: 400 });
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    console.error('[webhook] STRIPE_WEBHOOK_SECRET not configured');
    return NextResponse.json({ error: 'Webhook secret not configured' }, { status: 500 });
  }

  // Verify the webhook signature
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    console.error('[webhook] Signature verification failed:', err);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  // Handle events
  try {
    switch (event.type) {

      // ── Payment succeeded ──────────────────────────────────────────────────
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;

        if (session.payment_status !== 'paid') break; // Handle async payments separately

        const booking = await getBookingByStripeSession(session.id);
        if (!booking) {
          console.error(`[webhook] No booking found for session ${session.id}`);
          break;
        }

        // Update status to confirmed
        await updateBookingStatus(
          booking.id,
          'confirmed',
          session.payment_intent as string | undefined
        );

        // Send confirmation emails (non-blocking — don't fail the webhook if email fails)
        const confirmedBooking = { ...booking, status: 'confirmed' as const };
        await Promise.allSettled([
          sendBookingConfirmation(confirmedBooking),
          sendHostNotification(confirmedBooking),
        ]);

        console.log(`[webhook] Booking ${booking.id} confirmed`);
        break;
      }

      // ── Session expired (guest didn't complete checkout) ───────────────────
      case 'checkout.session.expired': {
        const session = event.data.object as Stripe.Checkout.Session;

        const booking = await getBookingByStripeSession(session.id);
        if (!booking) break;

        // Release the hold — mark as cancelled so dates open back up
        await updateBookingStatus(booking.id, 'cancelled');
        console.log(`[webhook] Booking ${booking.id} cancelled (session expired)`);
        break;
      }

      // ── Payment failed ─────────────────────────────────────────────────────
      case 'payment_intent.payment_failed': {
        const intent = event.data.object as Stripe.PaymentIntent;
        console.warn(`[webhook] Payment failed for intent ${intent.id}`);
        // Booking stays as "pending" — Stripe will retry or customer can retry
        break;
      }

      default:
        // Unhandled event type — log and ignore
        console.log(`[webhook] Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });

  } catch (err) {
    console.error(`[webhook] Error handling ${event.type}:`, err);
    // Return 200 so Stripe doesn't retry — log the error for manual review
    return NextResponse.json({ received: true, error: 'Internal processing error' });
  }
}