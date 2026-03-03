// ════════════════════════════════════════════════════════════════════════════
// STRIPE CONFIG
//
// Server-side Stripe client — never import this in client components.
// Use the publishable key (NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) on the client.
// ════════════════════════════════════════════════════════════════════════════

import Stripe from 'stripe';

export const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2024-06-20',
      typescript: true,
    })
  : (null as unknown as Stripe);

/**
 * Loads the Stripe.js client-side library.
 * Use this in client components with loadStripe().
 *
 * Example:
 *   import { getStripe } from '@/lib/stripe'
 *   const stripe = await getStripe()
 */
import { loadStripe, type Stripe as StripeClient } from '@stripe/stripe-js';

let stripePromise: Promise<StripeClient | null>;

export function getStripe(): Promise<StripeClient | null> {
  if (!stripePromise) {
    const key = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
    if (!key) {
      console.error(
        'Missing NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY — payments will not work.'
      );
      return Promise.resolve(null);
    }
    stripePromise = loadStripe(key);
  }
  return stripePromise;
}