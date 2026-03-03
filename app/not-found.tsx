// ════════════════════════════════════════════════════════════════════════════
// 404 NOT FOUND PAGE — app/not-found.tsx
//
// Next.js App Router renders this for any unmatched route.
// Warm, on-brand — doesn't feel like an error, feels like a detour.
// ════════════════════════════════════════════════════════════════════════════

import Link from 'next/link';
import { Leaf, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--color-cream)] flex items-center justify-center px-4 py-24">
      <div className="text-center max-w-lg">

        {/* Large decorative number */}
        <div className="relative mb-6 select-none" aria-hidden="true">
          <span
            className="font-display font-300 leading-none block"
            style={{
              fontSize: 'clamp(7rem, 20vw, 14rem)',
              color: 'var(--color-parchment-dark)',
              letterSpacing: '-0.04em',
            }}
          >
            404
          </span>
          {/* Leaf overlaid on the zero */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-[var(--color-sage)] flex items-center justify-center shadow-[var(--shadow-warm-lg)]">
              <Leaf size={28} strokeWidth={1.5} className="text-white" />
            </div>
          </div>
        </div>

        {/* Copy */}
        <h1 className="font-display text-3xl text-[var(--color-bark)] mb-3">
          Looks Like You Took a Wrong Turn
        </h1>
        <p className="font-serif text-[var(--color-stone)] leading-relaxed mb-10">
          No worries — it happens on Vermont back roads too. The page
          you&apos;re looking for doesn&apos;t exist, but there&apos;s plenty
          to explore from here.
        </p>

        {/* Navigation options */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
          <Link href="/" className="btn btn-primary">
            Back to Home
            <ArrowRight size={15} />
          </Link>
          <Link href="/rooms" className="btn btn-secondary">
            View Rooms
          </Link>
        </div>

        {/* Quick links */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {[
            { label: 'Gallery',      href: '/gallery' },
            { label: 'Things To Do', href: '/things-to-do' },
            { label: 'About',        href: '/about' },
            { label: 'Contact',      href: '/contact' },
          ].map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="font-sans text-sm text-[var(--color-stone)] hover:text-[var(--color-bark)] underline underline-offset-4 decoration-[var(--color-parchment-dark)] hover:decoration-[var(--color-sage-light)] transition-all"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}