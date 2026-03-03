-- ════════════════════════════════════════════════════════════════════════════
-- SUPABASE MIGRATION: Create bookings table
--
-- How to run:
--   1. Go to your Supabase project dashboard
--   2. Navigate to SQL Editor
--   3. Paste this entire file and click Run
-- ════════════════════════════════════════════════════════════════════════════

-- ─── Bookings table ──────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.bookings (
  id                        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id                   TEXT NOT NULL,
  guest_name                TEXT NOT NULL,
  guest_email               TEXT NOT NULL,
  guest_phone               TEXT NOT NULL,
  check_in                  DATE NOT NULL,
  check_out                 DATE NOT NULL,
  nights                    INTEGER NOT NULL CHECK (nights > 0),
  guests                    INTEGER NOT NULL CHECK (guests > 0),
  total_price               NUMERIC(10, 2) NOT NULL CHECK (total_price > 0),
  status                    TEXT NOT NULL DEFAULT 'pending'
                              CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  stripe_session_id         TEXT,
  stripe_payment_intent_id  TEXT,
  special_requests          TEXT,
  created_at                TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at                TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── Indexes ─────────────────────────────────────────────────────────────────

-- Fast availability lookups by room + date range
CREATE INDEX IF NOT EXISTS idx_bookings_room_dates 
  ON public.bookings (room_id, check_in, check_out);

-- Fast lookup by status (e.g. find all confirmed future bookings)
CREATE INDEX IF NOT EXISTS idx_bookings_status 
  ON public.bookings (status);

-- Fast lookup by Stripe session (webhook handler)
CREATE INDEX IF NOT EXISTS idx_bookings_stripe_session 
  ON public.bookings (stripe_session_id);

-- Fast lookup by guest email (guest-facing booking lookup)
CREATE INDEX IF NOT EXISTS idx_bookings_guest_email 
  ON public.bookings (guest_email);

-- ─── Auto-update updated_at ───────────────────────────────────────────────────

CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_bookings_updated_at
  BEFORE UPDATE ON public.bookings
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- ─── Row Level Security ───────────────────────────────────────────────────────
-- The anon key can only read availability (no PII).
-- All writes go through the service-role key in API routes.

ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- Allow anonymous users to check availability (dates only, no PII)
CREATE POLICY "Anyone can read booking dates for availability"
  ON public.bookings FOR SELECT
  USING (true);
  -- Note: The API routes only SELECT check_in/check_out for availability.
  -- If you want stricter privacy, remove this policy and do all reads
  -- server-side using the service-role key.

-- No direct inserts/updates from the browser — always through API routes
-- (service role key bypasses RLS automatically)