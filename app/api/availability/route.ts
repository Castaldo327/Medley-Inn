// ════════════════════════════════════════════════════════════════════════════
// GET /api/availability?roomId=maple-suite
//
// Returns an array of booked date strings for the given room.
// Used by the booking calendar to disable unavailable dates.
// ════════════════════════════════════════════════════════════════════════════

import { NextRequest, NextResponse } from 'next/server';
import { getRoomBookedDates } from '@/lib/bookings';
import { getRoomById } from '@/data/rooms';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(req: NextRequest) {
  const roomId = req.nextUrl.searchParams.get('roomId');

  if (!roomId) {
    return NextResponse.json(
      { success: false, error: 'roomId query parameter is required' },
      { status: 400 }
    );
  }

  const room = getRoomById(roomId);
  if (!room) {
    return NextResponse.json(
      { success: false, error: 'Room not found' },
      { status: 404 }
    );
  }

  try {
    const bookedDates = await getRoomBookedDates(roomId);
    return NextResponse.json(
      { success: true, data: { roomId, bookedDates } },
      {
        headers: {
          // Cache for 60s — availability is near-real-time but we don't need ms precision
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=30',
        },
      }
    );
  } catch (err) {
    console.error('[/api/availability] Error:', err);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch availability' },
      { status: 500 }
    );
  }
}