// ════════════════════════════════════════════════════════════════════════════
// BREAKFAST BANNER COMPONENT
// Full-bleed atmospheric section — dark background with breakfast photo.
// Highlights the breakfast experience as a key differentiator.
//
// TODO: Replace with real breakfast / dining photo
//       Ideal: overhead shot of breakfast spread, warm and abundant
// ════════════════════════════════════════════════════════════════════════════

import Image from 'next/image';
import Link from 'next/link';
import { Coffee, Egg, Wheat, Heart } from 'lucide-react';

const DETAILS = [
  {
    icon: Egg,
    label: 'Farm Fresh Eggs',
    description: 'From our small flock, collected each morning',
  },
  {
    icon: Wheat,
    label: 'House-Baked Pastries',
    description: 'Sourdough, scones, and seasonal fruit breads daily',
  },
  {
    icon: Coffee,
    label: 'Vermont Maple & Local Honey',
    description: 'Sourced from neighbours down the road',
  },
  {
    icon: Heart,
    label: 'Dietary Accommodations',
    description: 'Just let us know — we happily accommodate all needs',
  },
];

export default function BreakfastBanner() {
  return (
    <section
      className="relative overflow-hidden"
      aria-labelledby="breakfast-heading"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[560px]">

        {/* ── Left: Image ── */}
        <div className="relative min-h-[320px] lg:min-h-0 order-2 lg:order-1">
          {/* TODO: Replace src with real breakfast/dining photo — /public/images/home/breakfast.jpg */}
          <Image
            src="https://photos.zillowstatic.com/fp/d064ec8091a4066cdcf85651ff056c57-cc_ft_1536.webp"
            alt="A full Vermont farmhouse breakfast — fresh eggs, pastries, and local maple syrup"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          {/* Warm overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[rgba(44,30,18,0.2)] lg:to-[rgba(44,30,18,0.4)]" />
        </div>

        {/* ── Right: Content ── */}
        <div className="relative order-1 lg:order-2 bg-[var(--color-bark)] flex items-center">
          {/* Subtle radial glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left_center,rgba(196,151,58,0.1)_0%,transparent_60%)] pointer-events-none" />

          <div className="relative px-8 py-14 lg:px-12 xl:px-16 w-full">
            <span className="font-sans text-[0.65rem] font-600 tracking-[0.22em] uppercase text-[var(--color-gold-light)] block mb-5">
              Every Morning
            </span>
            <h2
              id="breakfast-heading"
              className="font-display text-[var(--color-cream)] mb-4"
            >
              Breakfast Worth{' '}
              <em className="italic text-[var(--color-gold-light)]">Waking Up For</em>
            </h2>
            <p className="font-serif text-[rgba(245,240,232,0.78)] leading-relaxed mb-8 max-w-md">
              {/* TODO: Replace with real breakfast description */}
              Every stay begins with a full Vermont breakfast — not a continental
              afterthought. We cook to order, use what's in season, and take
              pride in sending you off well-fed for whatever the day holds.
            </p>

            {/* Details grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {DETAILS.map(({ icon: Icon, label, description }) => (
                <div key={label} className="flex gap-3">
                  <div className="shrink-0 w-8 h-8 rounded-full bg-[rgba(196,151,58,0.15)] flex items-center justify-center mt-0.5">
                    <Icon size={14} className="text-[var(--color-gold-light)]" />
                  </div>
                  <div>
                    <p className="font-sans text-sm font-600 text-[var(--color-cream)] mb-0.5">
                      {label}
                    </p>
                    <p className="font-sans text-xs text-[rgba(245,240,232,0.6)] leading-relaxed">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Serving time note */}
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px flex-1 bg-[rgba(245,240,232,0.12)]" />
              <p className="font-sans text-xs text-[rgba(245,240,232,0.5)] tracking-wide whitespace-nowrap">
                {/* TODO: Update with real breakfast service time */}
                Served 7:30 – 9:30 AM · Dining room or in-room
              </p>
              <div className="h-px flex-1 bg-[rgba(245,240,232,0.12)]" />
            </div>

            <Link href="/rooms" className="btn btn-ghost">
              Book a Room
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}