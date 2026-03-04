// ════════════════════════════════════════════════════════════════════════════
// POST /api/contact
// Validates the contact form, sends an email to the host via Resend,
// and sends an auto-reply to the guest.
// ════════════════════════════════════════════════════════════════════════════

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : (null as unknown as Resend);

const BNB_NAME  = process.env.NEXT_PUBLIC_BNB_NAME  ?? 'Medley Bed & Breakfast';
const BNB_EMAIL = process.env.NEXT_PUBLIC_BNB_EMAIL ?? 'hello@medleyinn.com';
const FROM      = `${process.env.RESEND_FROM_NAME ?? BNB_NAME} <${process.env.RESEND_FROM_EMAIL ?? 'onboarding@resend.dev'}>`;

// ─── Validation schema ────────────────────────────────────────────────────────

const contactSchema = z.object({
  name:             z.string().min(2).max(100),
  email:            z.string().email(),
  phone:            z.string().max(20).optional(),
  subject:          z.string().min(2).max(200),
  message:          z.string().min(10).max(2000),
  preferredContact: z.enum(['email', 'phone']).optional(),
});

// ─── Handler ──────────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const body   = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: 'Please check your form and try again.', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { name, email, phone, subject, message, preferredContact } = parsed.data;

    // ── Email to host ─────────────────────────────────────────────────────────
    await resend.emails.send({
      from:    FROM,
      to:      BNB_EMAIL,
      reply_to: email,
      subject: `Website Inquiry: ${subject}`,
      html: `
        <div style="font-family: Georgia, serif; max-width: 560px; color: #4A3728;">
          <h2 style="font-size: 20px; margin-bottom: 4px;">New Contact Form Submission</h2>
          <p style="color: #9E9085; font-size: 13px; margin-top: 0;">Received from ${BNB_NAME} website</p>
          <hr style="border: none; border-top: 1px solid #EDE5D0; margin: 16px 0;" />
          <table style="width: 100%; font-size: 14px; border-collapse: collapse;">
            <tr><td style="padding: 6px 0; color: #9E9085; width: 120px;">Name</td><td style="padding: 6px 0; font-weight: bold;">${name}</td></tr>
            <tr><td style="padding: 6px 0; color: #9E9085;">Email</td><td style="padding: 6px 0;"><a href="mailto:${email}" style="color: #7A8C6E;">${email}</a></td></tr>
            ${phone ? `<tr><td style="padding: 6px 0; color: #9E9085;">Phone</td><td style="padding: 6px 0;">${phone}</td></tr>` : ''}
            ${preferredContact ? `<tr><td style="padding: 6px 0; color: #9E9085;">Prefers</td><td style="padding: 6px 0; text-transform: capitalize;">${preferredContact}</td></tr>` : ''}
            <tr><td style="padding: 6px 0; color: #9E9085;">Subject</td><td style="padding: 6px 0;">${subject}</td></tr>
          </table>
          <hr style="border: none; border-top: 1px solid #EDE5D0; margin: 16px 0;" />
          <h3 style="font-size: 13px; text-transform: uppercase; letter-spacing: 0.1em; color: #9E9085; margin-bottom: 8px;">Message</h3>
          <p style="font-size: 15px; line-height: 1.7; white-space: pre-wrap;">${message}</p>
          <hr style="border: none; border-top: 1px solid #EDE5D0; margin: 16px 0;" />
          <p style="font-size: 12px; color: #BEB5AB;">Reply directly to this email to respond to ${name}.</p>
        </div>
      `,
    });

    // ── Auto-reply to guest ───────────────────────────────────────────────────
    await resend.emails.send({
      from:    FROM,
      to:      email,
      subject: `We received your message — ${BNB_NAME}`,
      html: `
        <div style="font-family: Georgia, serif; background: #F5F0E8; padding: 40px 20px;">
          <div style="max-width: 520px; margin: 0 auto; background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 16px rgba(74,55,40,0.12);">
            <div style="background: #4A3728; padding: 28px 32px; text-align: center;">
              <h1 style="color: #F5F0E8; font-size: 22px; margin: 0; letter-spacing: 0.04em;">${BNB_NAME}</h1>
            </div>
            <div style="padding: 36px 32px;">
              <p style="font-size: 17px; color: #4A3728; margin: 0 0 16px;">Dear ${name},</p>
              <p style="font-size: 15px; color: #6B5344; line-height: 1.75; margin: 0 0 16px;">
                Thank you for reaching out. We've received your message and will get back to you within 24 hours.
              </p>
              <div style="background: #F5F0E8; border-radius: 6px; padding: 16px 20px; margin-bottom: 24px;">
                <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; color: #9E9085; margin: 0 0 6px;">Your message</p>
                <p style="font-size: 14px; color: #4A3728; line-height: 1.6; margin: 0; white-space: pre-wrap;">${message}</p>
              </div>
              <p style="font-size: 14px; color: #6B5344; line-height: 1.7; margin: 0 0 6px;">
                In the meantime, feel free to browse our rooms or explore things to do in the area.
              </p>
              <p style="font-size: 14px; color: #6B5344; line-height: 1.7;">
                Warm regards,<br />
                <strong style="color: #4A3728;">The ${BNB_NAME} Team</strong>
              </p>
            </div>
            <div style="background: #EDE5D0; padding: 20px 32px; text-align: center;">
              <p style="font-size: 12px; color: #9E9085; margin: 0;">
                ${BNB_NAME} · ${process.env.NEXT_PUBLIC_BNB_ADDRESS ?? '123 Maple Lane, Linconsville, VT'}<br />
                <a href="mailto:${BNB_EMAIL}" style="color: #7A8C6E;">${BNB_EMAIL}</a> · ${process.env.NEXT_PUBLIC_BNB_PHONE ?? '908-555-0000'}
              </p>
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true, data: { message: 'Message sent successfully' } });

  } catch (err) {
    console.error('[/api/contact] Error:', err);
    return NextResponse.json(
      { success: false, error: 'Failed to send your message. Please try again or call us directly.' },
      { status: 500 }
    );
  }
}