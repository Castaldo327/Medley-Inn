// ════════════════════════════════════════════════════════════════════════════
// CONTACT PAGE — /contact
// ════════════════════════════════════════════════════════════════════════════

import type { Metadata } from 'next';
import Link from 'next/link';
import {
  MapPin, Phone, Mail, Clock, Instagram, Facebook,
} from 'lucide-react';
import ContactForm from '@/components/contact/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with the inn — questions about availability, special occasions, accessibility, or anything else. We respond within 24 hours.',
};

// ─── Config — TODO: replace all with real values ─────────────────────────────

const CONTACT = {
  // TODO: Replace with real address
  address:       '33 Sea View Drive, Lincolnville, ME 04849',
  // TODO: Replace with real phone
  phone:         '908-555-0000',
  // TODO: Replace with real email
  email:         'hello@medleyinn.com',
  // TODO: Update check-in/out times if different
  checkin:       '3:00 PM – 8:00 PM',
  checkout:      'By 11:00 AM',
  // TODO: Replace with real Google Maps embed URL
  // Generate at: maps.google.com → Share → Embed a map → copy src URL
  mapEmbedUrl:   '',
  // TODO: Replace with real social URLs
  instagram:     'https://instagram.com/your-bnb',
  facebook:      'https://facebook.com/your-bnb',
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ContactPage() {
  return (
    <>
      {/* Page header */}
      <div className="page-header">
        <div className="container-site">
          <span className="eyebrow" style={{ color: 'var(--color-gold-light)' }}>
            Get In Touch
          </span>
          <h1 className="mt-2 mb-3">Contact Us</h1>
          <p
            className="font-serif max-w-xl mx-auto leading-relaxed"
            style={{ color: 'rgba(245,240,232,0.75)' }}
          >
            We love hearing from guests — whether you&apos;re planning a stay,
            have a question, or just want to say hello.
          </p>
        </div>
      </div>

      <section className="section bg-[var(--color-cream)]">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

            {/* ── Left: Contact info + map ── */}
            <div className="lg:col-span-2 space-y-8">

              {/* Info card */}
              <div className="bg-[var(--color-parchment)] rounded-2xl border border-[var(--color-parchment-dark)] p-7 space-y-5">
                <h2 className="font-display text-2xl text-[var(--color-bark)]">
                  Find Us
                </h2>

                <div className="space-y-4">
                  {/* Address */}
                  <div className="flex gap-3">
                    <div className="shrink-0 w-8 h-8 rounded-full bg-[rgba(122,140,110,0.15)] flex items-center justify-center mt-0.5">
                      <MapPin size={14} className="text-[var(--color-sage)]" />
                    </div>
                    <div>
                      <p className="font-sans text-[0.65rem] font-600 tracking-[0.1em] uppercase text-[var(--color-stone)] mb-0.5">
                        Address
                      </p>
                      <a
                        href={`https://maps.google.com/?q=${encodeURIComponent(CONTACT.address)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-sans text-sm text-[var(--color-bark-light)] hover:text-[var(--color-bark)] transition-colors leading-relaxed"
                      >
                        {CONTACT.address}
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex gap-3">
                    <div className="shrink-0 w-8 h-8 rounded-full bg-[rgba(122,140,110,0.15)] flex items-center justify-center">
                      <Phone size={14} className="text-[var(--color-sage)]" />
                    </div>
                    <div>
                      <p className="font-sans text-[0.65rem] font-600 tracking-[0.1em] uppercase text-[var(--color-stone)] mb-0.5">
                        Phone
                      </p>
                      <a
                        href={`tel:${CONTACT.phone.replace(/\D/g, '')}`}
                        className="font-sans text-sm text-[var(--color-bark-light)] hover:text-[var(--color-bark)] transition-colors"
                      >
                        {CONTACT.phone}
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex gap-3">
                    <div className="shrink-0 w-8 h-8 rounded-full bg-[rgba(122,140,110,0.15)] flex items-center justify-center">
                      <Mail size={14} className="text-[var(--color-sage)]" />
                    </div>
                    <div>
                      <p className="font-sans text-[0.65rem] font-600 tracking-[0.1em] uppercase text-[var(--color-stone)] mb-0.5">
                        Email
                      </p>
                      <a
                        href={`mailto:${CONTACT.email}`}
                        className="font-sans text-sm text-[var(--color-bark-light)] hover:text-[var(--color-bark)] transition-colors"
                      >
                        {CONTACT.email}
                      </a>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex gap-3">
                    <div className="shrink-0 w-8 h-8 rounded-full bg-[rgba(122,140,110,0.15)] flex items-center justify-center">
                      <Clock size={14} className="text-[var(--color-sage)]" />
                    </div>
                    <div>
                      <p className="font-sans text-[0.65rem] font-600 tracking-[0.1em] uppercase text-[var(--color-stone)] mb-1">
                        Check-in / Check-out
                      </p>
                      <p className="font-sans text-sm text-[var(--color-bark-light)]">
                        Check-in: {CONTACT.checkin}
                      </p>
                      <p className="font-sans text-sm text-[var(--color-bark-light)]">
                        Check-out: {CONTACT.checkout}
                      </p>
                      <p className="font-sans text-xs text-[var(--color-stone)] mt-1">
                        Late arrival? Just let us know in advance.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Social links */}
                <div className="pt-4 border-t border-[var(--color-parchment-dark)]">
                  <p className="font-sans text-[0.65rem] font-600 tracking-[0.1em] uppercase text-[var(--color-stone)] mb-3">
                    Follow Along
                  </p>
                  <div className="flex gap-3">
                    <a
                      href={CONTACT.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-[var(--color-parchment-dark)] font-sans text-xs text-[var(--color-bark-light)] hover:text-[var(--color-bark)] hover:border-[var(--color-stone-light)] transition-all"
                      aria-label="Instagram"
                    >
                      <Instagram size={14} />
                      Instagram
                    </a>
                    <a
                      href={CONTACT.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-[var(--color-parchment-dark)] font-sans text-xs text-[var(--color-bark-light)] hover:text-[var(--color-bark)] hover:border-[var(--color-stone-light)] transition-all"
                      aria-label="Facebook"
                    >
                      <Facebook size={14} />
                      Facebook
                    </a>
                  </div>
                </div>
              </div>

              {/* Map embed */}
              {CONTACT.mapEmbedUrl ? (
                <div className="rounded-2xl overflow-hidden shadow-[var(--shadow-warm)] aspect-[4/3]">
                  <iframe
                    src={CONTACT.mapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Inn location map"
                  />
                </div>
              ) : (
                // Placeholder until real map URL is added
                <div className="rounded-2xl overflow-hidden shadow-[var(--shadow-warm)] aspect-[4/3] bg-[var(--color-parchment)] border border-[var(--color-parchment-dark)] flex flex-col items-center justify-center gap-3">
                  <MapPin size={28} className="text-[var(--color-stone-light)]" />
                  <p className="font-sans text-sm text-[var(--color-stone)] text-center px-6">
                    Map coming soon.
                  </p>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(CONTACT.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    Open in Google Maps
                  </a>
                </div>
              )}
            </div>

            {/* ── Right: Contact form ── */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl shadow-[var(--shadow-warm)] border border-[var(--color-parchment-dark)] p-7 lg:p-10">
                <h2 className="font-display text-2xl text-[var(--color-bark)] mb-2">
                  Send Us a Message
                </h2>
                <p className="font-serif text-sm text-[var(--color-stone)] mb-7 leading-relaxed">
                  Whether you&apos;re checking availability, planning a special occasion,
                  or just have a question — we&apos;re here.
                </p>
                <ContactForm />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ strip */}
      <section className="section bg-[var(--color-parchment)]" aria-labelledby="faq-heading">
        <div className="container-site">
          <span className="eyebrow">Quick Answers</span>
          <h2 id="faq-heading" className="font-display text-[var(--color-bark)] mb-10">
            Common Questions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                q: 'What time is breakfast served?',
                a: 'Breakfast is served each morning from 7:30 to 9:30 AM in the dining room, or we can arrange in-room service on request.',
              },
              {
                q: 'Is there parking on site?',
                a: 'Yes — complimentary parking is available for all guests directly on the property. No need to book in advance.',
              },
              {
                q: 'Do you accommodate dietary requirements?',
                a: 'Absolutely. We accommodate vegetarian, vegan, gluten-free, and most other dietary needs. Just let us know when you book.',
              },
              {
                q: 'What is your cancellation policy?',
                a: 'Full refund for cancellations made 7 or more days before check-in. Cancellations within 7 days are non-refundable.',
              },
              {
                q: 'Are pets allowed?',
                // TODO: Update with real pet policy
                a: 'We love animals but unfortunately cannot accommodate pets at the inn. Please contact us if you have specific needs.',
              },
              {
                q: 'Is the inn accessible?',
                a: 'The Garden Room is our accessible room with wide doorways and a roll-in shower. Contact us to discuss your specific needs.',
              },
            ].map(({ q, a }) => (
              <div
                key={q}
                className="bg-white rounded-xl p-6 border border-[var(--color-parchment-dark)] shadow-[var(--shadow-warm-sm)]"
              >
                <h3 className="font-sans text-sm font-600 text-[var(--color-bark)] mb-2">
                  {q}
                </h3>
                <p className="font-sans text-sm text-[var(--color-stone)] leading-relaxed">
                  {a}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <p className="font-serif text-[var(--color-stone)] mb-4">
              Don&apos;t see your question? We&apos;re happy to help.
            </p>
            <a
              href={`tel:${CONTACT.phone.replace(/\D/g, '')}`}
              className="btn btn-primary"
            >
              <Phone size={15} />
              Call Us Now
            </a>
          </div>
        </div>
      </section>

      {/* Booking nudge */}
      <section className="py-14 bg-[var(--color-bark)]">
        <div className="container-site text-center">
          <h2 className="font-display text-[var(--color-cream)] mb-4">
            Ready to Book?
          </h2>
          <p
            className="font-serif max-w-md mx-auto mb-8 leading-relaxed"
            style={{ color: 'rgba(245,240,232,0.7)' }}
          >
            Skip the back-and-forth — check availability and book your room directly.
          </p>
          <Link href="/rooms" className="btn btn-gold btn-lg">
            View Rooms &amp; Availability
          </Link>
        </div>
      </section>
    </>
  );
}