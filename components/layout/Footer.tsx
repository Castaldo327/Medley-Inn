// ════════════════════════════════════════════════════════════════════════════
// FOOTER
//
// Four-column layout:
//   1. Inn identity / tagline
//   2. Quick navigation links
//   3. Contact info + hours
//   4. Newsletter / social
//
// TODO: Fill in real social media URLs and business hours
// ════════════════════════════════════════════════════════════════════════════

import Link from 'next/link';
import {
  Leaf,
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  ExternalLink,
} from 'lucide-react';

// ─── Config ───────────────────────────────────────────────────────────────────
// TODO: Update all contact info and social links with real data

const CONTACT = {
  address: '33 Sea View Drive, Lincolnville, ME 04849', // TODO: Real address
  phone:   '908-555-0000',                  // TODO: Real phone
  email:   'hello@medleyinn.com',              // TODO: Real email
};

const SOCIAL = {
  instagram: 'https://instagram.com/your-bnb',  // TODO: Real IG handle
  facebook:  'https://facebook.com/your-bnb',   // TODO: Real FB page
};

const QUICK_LINKS = [
  { label: 'Our Rooms',    href: '/rooms' },
  { label: 'Gallery',      href: '/gallery' },
  { label: 'Things To Do', href: '/things-to-do' },
  { label: 'About Us',     href: '/about' },
  { label: 'Contact',      href: '/contact' },
];

const LEGAL_LINKS = [
  { label: 'Privacy Policy',  href: '/privacy' },
  { label: 'Cancellation',    href: '/cancellation-policy' },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="bg-[var(--color-charcoal)] text-[var(--color-stone-light)]"
      role="contentinfo"
    >
      {/* ── Top band — warm sage accent ── */}
      <div className="h-1 bg-gradient-to-r from-[var(--color-sage-dark)] via-[var(--color-gold)] to-[var(--color-sage-dark)]" />

      {/* ── Main footer body ── */}
      <div className="container-site py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* ── Col 1: Identity ── */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="flex items-center gap-2.5 mb-5 group"
              aria-label="Home"
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[rgba(122,140,110,0.2)] text-[var(--color-sage-light)] group-hover:bg-[rgba(122,140,110,0.3)] transition-colors">
                <Leaf size={15} strokeWidth={1.5} />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-400 text-[var(--color-cream)]">
                  Medley Inn
                </span>
                <span className="font-sans text-[0.6rem] tracking-[0.18em] uppercase text-[var(--color-stone)]">
                  Bed &amp; Breakfast
                </span>
              </div>
            </Link>

            {/* Tagline */}
            {/* TODO: Replace with real inn tagline */}
            <p className="font-serif text-sm text-[var(--color-stone)] leading-relaxed mb-6 italic">
              &ldquo;Where Maine hospitality feels like coming home.&rdquo;
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3">
              <a
                href={SOCIAL.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-full border border-[rgba(255,255,255,0.1)] text-[var(--color-stone)] hover:text-[var(--color-cream)] hover:border-[var(--color-sage-light)] transition-all duration-200"
                aria-label="Follow us on Instagram"
              >
                <Instagram size={16} strokeWidth={1.5} />
              </a>
              <a
                href={SOCIAL.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-full border border-[rgba(255,255,255,0.1)] text-[var(--color-stone)] hover:text-[var(--color-cream)] hover:border-[var(--color-sage-light)] transition-all duration-200"
                aria-label="Follow us on Facebook"
              >
                <Facebook size={16} strokeWidth={1.5} />
              </a>
              {/* Google Reviews link */}
              <a
                href="https://google.com"  // TODO: Add real Google Business profile URL
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[rgba(255,255,255,0.1)] text-[var(--color-stone)] hover:text-[var(--color-cream)] hover:border-[var(--color-sage-light)] transition-all duration-200 font-sans text-xs"
                aria-label="Read our Google Reviews"
              >
                Google Reviews
                <ExternalLink size={11} />
              </a>
            </div>
          </div>

          {/* ── Col 2: Quick links ── */}
          <div>
            <h3 className="font-sans text-[0.65rem] font-600 tracking-[0.18em] uppercase text-[var(--color-sage-light)] mb-5">
              Explore
            </h3>
            <ul className="flex flex-col gap-2.5" role="list">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-[var(--color-stone)] hover:text-[var(--color-cream)] transition-colors duration-150 flex items-center gap-1.5 group"
                  >
                    <span className="w-0 group-hover:w-2 overflow-hidden transition-all duration-150 text-[var(--color-sage-light)]">
                      ›
                    </span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3: Contact ── */}
          <div>
            <h3 className="font-sans text-[0.65rem] font-600 tracking-[0.18em] uppercase text-[var(--color-sage-light)] mb-5">
              Find Us
            </h3>
            <ul className="flex flex-col gap-4" role="list">
              <li>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(CONTACT.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-3 group"
                  aria-label={`Address: ${CONTACT.address}`}
                >
                  <MapPin
                    size={15}
                    className="mt-0.5 shrink-0 text-[var(--color-sage)] group-hover:text-[var(--color-sage-light)] transition-colors"
                  />
                  <span className="font-sans text-sm text-[var(--color-stone)] group-hover:text-[var(--color-cream)] transition-colors leading-relaxed">
                    {CONTACT.address}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT.phone.replace(/\D/g, '')}`}
                  className="flex items-center gap-3 group"
                  aria-label={`Phone: ${CONTACT.phone}`}
                >
                  <Phone
                    size={15}
                    className="shrink-0 text-[var(--color-sage)] group-hover:text-[var(--color-sage-light)] transition-colors"
                  />
                  <span className="font-sans text-sm text-[var(--color-stone)] group-hover:text-[var(--color-cream)] transition-colors">
                    {CONTACT.phone}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-3 group"
                  aria-label={`Email: ${CONTACT.email}`}
                >
                  <Mail
                    size={15}
                    className="shrink-0 text-[var(--color-sage)] group-hover:text-[var(--color-sage-light)] transition-colors"
                  />
                  <span className="font-sans text-sm text-[var(--color-stone)] group-hover:text-[var(--color-cream)] transition-colors">
                    {CONTACT.email}
                  </span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <Clock
                    size={15}
                    className="mt-0.5 shrink-0 text-[var(--color-sage)]"
                  />
                  <div className="font-sans text-sm text-[var(--color-stone)] leading-relaxed">
                    {/* TODO: Update with real check-in/out times */}
                    Check-in: 3:00 PM – 8:00 PM<br />
                    Check-out: by 11:00 AM<br />
                    <span className="text-xs text-[var(--color-stone)] opacity-70">
                      Late arrival? Just let us know.
                    </span>
                  </div>
                </div>
              </li>
            </ul>
          </div>

          {/* ── Col 4: Book / Newsletter ── */}
          <div>
            <h3 className="font-sans text-[0.65rem] font-600 tracking-[0.18em] uppercase text-[var(--color-sage-light)] mb-5">
              Book Direct
            </h3>
            <p className="font-sans text-sm text-[var(--color-stone)] leading-relaxed mb-5">
              Book direct for the best rate — no booking fees, and we'll hold your
              room with a flexible cancellation policy.
            </p>
            <Link
              href="/rooms"
              className="btn btn-sm inline-flex"
              style={{
                backgroundColor: 'var(--color-gold)',
                color: 'white',
                borderColor: 'var(--color-gold)',
              }}
            >
              Check Availability
            </Link>

            {/* Season badge */}
            <div className="mt-6 p-4 rounded-lg border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.03)]">
              <p className="font-sans text-xs text-[var(--color-sage-light)] tracking-wide uppercase mb-1">
                Currently booking
              </p>
              {/* TODO: Update seasonal messaging periodically */}
              <p className="font-display text-[1.1rem] text-[var(--color-cream)]">
                Spring &amp; Summer 2026
              </p>
              <p className="font-sans text-xs text-[var(--color-stone)] mt-1">
                Foliage season fills fast — reserve early.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-[rgba(255,255,255,0.06)]">
        <div className="container-site py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-xs text-[var(--color-stone)] opacity-70 text-center sm:text-left">
            &copy; {year}{' '}
            {/* TODO: Replace with real B&B legal name */}
            Maine Bed &amp; Breakfast, LLC. All rights reserved.
          </p>
          <ul className="flex items-center gap-4" role="list">
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-sans text-xs text-[var(--color-stone)] opacity-70 hover:opacity-100 hover:text-[var(--color-cream)] transition-all"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}