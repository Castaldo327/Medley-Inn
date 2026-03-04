// ════════════════════════════════════════════════════════════════════════════
// EMAIL — Transactional emails via Resend
//
// Resend free tier: 3,000 emails/month, 100/day
// Sign up at https://resend.com and add RESEND_API_KEY to .env.local
//
// TODO: Customize the email templates with:
//   • Real B&B name, logo, and branding colors
//   • Actual check-in instructions and directions
//   • Real host contact info
//   • Cancellation policy text
// ════════════════════════════════════════════════════════════════════════════

import { Resend } from 'resend';
import { formatDisplayDate, formatPrice } from '@/lib/utils';
import type { Booking } from '@/types';
import { getRoomById } from '@/data/rooms';

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : (null as unknown as Resend);

const FROM = `${process.env.RESEND_FROM_NAME ?? 'Medley Bed & Breakfast'} <${process.env.RESEND_FROM_EMAIL ?? 'reservations@resend.dev'}>`;
const BNB_NAME = process.env.NEXT_PUBLIC_BNB_NAME ?? 'Medley Bed & Breakfast';
const BNB_EMAIL = process.env.NEXT_PUBLIC_BNB_EMAIL ?? 'hello@medleyinn.com';
const BNB_PHONE = process.env.NEXT_PUBLIC_BNB_PHONE ?? '908-555-0000';

// ─── Guest confirmation ───────────────────────────────────────────────────────

export async function sendBookingConfirmation(booking: Booking): Promise<void> {
  const room = getRoomById(booking.roomId);
  const roomName = room?.name ?? booking.roomId;

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Booking Confirmation</title>
</head>
<body style="font-family: Georgia, serif; background: #F5F0E8; margin: 0; padding: 40px 20px;">
  <div style="max-width: 560px; margin: 0 auto; background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 16px rgba(74,55,40,0.12);">
    
    <!-- Header -->
    <div style="background: #4A3728; padding: 32px; text-align: center;">
      <h1 style="color: #F5F0E8; font-size: 24px; margin: 0; letter-spacing: 0.05em;">
        ${BNB_NAME}
      </h1>
      <p style="color: #C4973A; margin: 8px 0 0; font-size: 14px; letter-spacing: 0.1em; text-transform: uppercase;">
        Reservation Confirmed
      </p>
    </div>

    <!-- Body -->
    <div style="padding: 40px 32px;">
      <p style="color: #4A3728; font-size: 18px; margin: 0 0 24px;">
        Dear ${booking.guestName},
      </p>
      <p style="color: #6B5344; line-height: 1.7; margin: 0 0 32px;">
        We're delighted to confirm your reservation. We look forward to welcoming you to ${BNB_NAME}.
      </p>

      <!-- Booking Details -->
      <div style="background: #F5F0E8; border-radius: 6px; padding: 24px; margin-bottom: 32px;">
        <h2 style="color: #4A3728; font-size: 14px; text-transform: uppercase; letter-spacing: 0.1em; margin: 0 0 16px;">
          Reservation Details
        </h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="color: #9E9085; font-size: 13px; padding: 6px 0;">Reservation #</td>
            <td style="color: #4A3728; font-size: 13px; text-align: right; font-weight: bold;">
              ${booking.id.toUpperCase().slice(0, 8)}
            </td>
          </tr>
          <tr>
            <td style="color: #9E9085; font-size: 13px; padding: 6px 0;">Room</td>
            <td style="color: #4A3728; font-size: 13px; text-align: right;">${roomName}</td>
          </tr>
          <tr>
            <td style="color: #9E9085; font-size: 13px; padding: 6px 0;">Check-in</td>
            <td style="color: #4A3728; font-size: 13px; text-align: right;">
              ${formatDisplayDate(booking.checkIn)} · ${room?.checkInTime ?? '3:00 PM'}
            </td>
          </tr>
          <tr>
            <td style="color: #9E9085; font-size: 13px; padding: 6px 0;">Check-out</td>
            <td style="color: #4A3728; font-size: 13px; text-align: right;">
              ${formatDisplayDate(booking.checkOut)} · ${room?.checkOutTime ?? '11:00 AM'}
            </td>
          </tr>
          <tr>
            <td style="color: #9E9085; font-size: 13px; padding: 6px 0;">Guests</td>
            <td style="color: #4A3728; font-size: 13px; text-align: right;">${booking.guests}</td>
          </tr>
          <tr style="border-top: 1px solid #EDE5D0;">
            <td style="color: #4A3728; font-size: 14px; padding: 12px 0 0; font-weight: bold;">
              Total Paid
            </td>
            <td style="color: #C4973A; font-size: 16px; text-align: right; padding-top: 12px; font-weight: bold;">
              ${formatPrice(booking.totalPrice)}
            </td>
          </tr>
        </table>
      </div>

      <!-- Check-in Info -->
      <!-- TODO: Replace with real check-in instructions and directions -->
      <div style="border-left: 3px solid #7A8C6E; padding-left: 16px; margin-bottom: 32px;">
        <h3 style="color: #4A3728; font-size: 14px; margin: 0 0 8px;">Getting Here</h3>
        <p style="color: #6B5344; font-size: 13px; line-height: 1.6; margin: 0;">
          We'll send detailed directions and check-in instructions closer to your arrival date.
          In the meantime, feel free to reach out with any questions.
        </p>
      </div>

      <!-- Special Requests -->
      ${booking.specialRequests ? `
      <div style="background: #EDE5D0; border-radius: 6px; padding: 16px; margin-bottom: 32px;">
        <p style="color: #9E9085; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; margin: 0 0 8px;">
          Your Special Requests
        </p>
        <p style="color: #4A3728; font-size: 13px; margin: 0; line-height: 1.6;">
          "${booking.specialRequests}"
        </p>
      </div>
      ` : ''}

      <!-- Contact -->
      <p style="color: #6B5344; font-size: 13px; line-height: 1.7; margin: 0;">
        Questions? Contact us at 
        <a href="mailto:${BNB_EMAIL}" style="color: #7A8C6E;">${BNB_EMAIL}</a> 
        or call <a href="tel:${BNB_PHONE}" style="color: #7A8C6E;">${BNB_PHONE}</a>.
      </p>
    </div>

    <!-- Footer -->
    <div style="background: #EDE5D0; padding: 24px 32px; text-align: center;">
      <p style="color: #9E9085; font-size: 12px; margin: 0;">
        ${BNB_NAME} · 
        <!-- TODO: Add real address -->
        33 Sea View Drive, Lincolnville, ME 04849
      </p>
      <p style="color: #9E9085; font-size: 11px; margin: 8px 0 0;">
        Cancellation policy: Full refund if cancelled 7+ days before check-in.
        <!-- TODO: Update with real cancellation policy -->
      </p>
    </div>
  </div>
</body>
</html>
  `.trim();

  await resend.emails.send({
    from: FROM,
    to: booking.guestEmail,
    subject: `Booking Confirmed — ${roomName}, ${formatDisplayDate(booking.checkIn)}`,
    html,
  });
}

// ─── Host notification ────────────────────────────────────────────────────────

export async function sendHostNotification(booking: Booking): Promise<void> {
  const room = getRoomById(booking.roomId);
  const roomName = room?.name ?? booking.roomId;

  const html = `
<div style="font-family: sans-serif; max-width: 480px;">
  <h2>New Booking — ${roomName}</h2>
  <table>
    <tr><td><b>Guest</b></td><td>${booking.guestName}</td></tr>
    <tr><td><b>Email</b></td><td>${booking.guestEmail}</td></tr>
    <tr><td><b>Phone</b></td><td>${booking.guestPhone}</td></tr>
    <tr><td><b>Check-in</b></td><td>${formatDisplayDate(booking.checkIn)}</td></tr>
    <tr><td><b>Check-out</b></td><td>${formatDisplayDate(booking.checkOut)}</td></tr>
    <tr><td><b>Nights</b></td><td>${booking.nights}</td></tr>
    <tr><td><b>Guests</b></td><td>${booking.guests}</td></tr>
    <tr><td><b>Total</b></td><td>${formatPrice(booking.totalPrice)}</td></tr>
    ${booking.specialRequests ? `<tr><td><b>Requests</b></td><td>${booking.specialRequests}</td></tr>` : ''}
  </table>
</div>
  `.trim();

  await resend.emails.send({
    from: FROM,
    to: BNB_EMAIL,
    subject: `New Booking: ${booking.guestName} — ${roomName} (${formatDisplayDate(booking.checkIn)})`,
    html,
  });
}