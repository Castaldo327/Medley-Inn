// ════════════════════════════════════════════════════════════════════════════
// SUPABASE CONFIG
//
// Two clients:
//   • supabase        — browser-safe anon client (use in components + API routes)
//   • supabaseAdmin   — service-role client (use ONLY in API routes, never browser)
//
// Setup steps:
//   1. Create a free project at https://supabase.com
//   2. Copy the URL and anon key from Project Settings → API
//   3. Add them to .env.local
//   4. Run the SQL in /supabase/migrations/ to create the bookings table
// ════════════════════════════════════════════════════════════════════════════

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Browser-safe client — uses anon key, respects Row Level Security
export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : (null as unknown as ReturnType<typeof createClient>);

// Server-side admin client — bypasses RLS, server-only
// NEVER import supabaseAdmin in client components
let _supabaseAdmin: ReturnType<typeof createClient> | null = null;

export function getSupabaseAdmin() {
  if (_supabaseAdmin) return _supabaseAdmin;

  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceRoleKey) {
    throw new Error(
      'Missing SUPABASE_SERVICE_ROLE_KEY — required for admin operations.'
    );
  }

  _supabaseAdmin = createClient(supabaseUrl!, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  return _supabaseAdmin;
}