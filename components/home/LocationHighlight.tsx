// ════════════════════════════════════════════════════════════════════════════
// LOCATION HIGHLIGHT COMPONENT
// Full-bleed section with split layout:
//   Left:  atmospheric photo of the Vermont landscape
//   Right: "Why Vermont" copy + top activity teasers + CTA
//
// TODO: Replace image src with real local landscape / activity photo
// ════════════════════════════════════════════════════════════════════════════

import Image from 'next/image';
import Link from 'next/link';
import { Mountain, Bike, Utensils, Snowflake, Leaf } from 'lucide-react';

// ─── Season highlights config ─────────────────────────────────────────────────
// TODO: Update descriptions and distances to match the actual B&B location

const SEASONS = [
  {
    icon: Leaf,
    label: 'Fall Foliage',
    description: 'Peak foliage typically mid-Sept to mid-Oct. Trailheads from our door.',
    color: 'text-[#B35A1F]',
  },
  {
    icon: Snowflake,
    label: 'Winter Skiing',
    description: 'World-class skiing minutes away. We warm you up when you return.',
    color: 'text-[#5B8FA8]',
  },
  {
    icon: Mountain,
    label: 'Summer Hiking',
    description: 'The Long Trail, easy ridge walks, and summit views for every level.',
    color: 'text-[var(--color-sage)]',
  },
  {
    icon: Bike,
    label: 'Spring Cycling',
    description: 'Paved rail trails and country roads as the world turns green.',
    color: 'text-[var(--color-gold)]',
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function LocationHighlight() {
  return (
    <section
      className="section-lg bg-[var(--color-cream)]"
      aria-labelledby="location-heading"
    >
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── Left: Image ── */}
          <div className="relative">
            {/* Main image */}
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-[var(--shadow-warm-xl)]">
              {/* TODO: Replace src with real Vermont landscape photo — /public/images/hero/location.jpg */}
              <Image
                src="https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=900&q=85"
                alt="Vermont autumn landscape — rolling hills and farmland"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Warm overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(44,30,18,0.3)] to-transparent" />
            </div>

            {/* Floating accent card — distance callout */}
            <div className="absolute -bottom-6 -right-4 lg:-right-8 bg-[var(--color-bark)] text-[var(--color-cream)] rounded-xl p-5 shadow-[var(--shadow-warm-xl)] max-w-[200px]">
              {/* TODO: Update "12 min" with real drive time from B&B to nearest ski mountain */}
              <p className="font-display text-3xl leading-none mb-1">
                12 min
              </p>
              <p className="font-sans text-xs text-[rgba(245,240,232,0.7)] leading-tight">
                to Stowe Mountain Resort
              </p>
              <div className="mt-3 pt-3 border-t border-[rgba(245,240,232,0.15)]">
                {/* TODO: Update "2.4 mi" with real distance to nearest hiking trailhead */}
                <p className="font-display text-2xl leading-none mb-1">
                  2.4 mi
                </p>
                <p className="font-sans text-xs text-[rgba(245,240,232,0.7)] leading-tight">
                  to nearest hiking trailhead
                </p>
              </div>
            </div>

            {/* Dining badge */}
            <div className="absolute -top-4 -left-4 lg:-left-6 bg-[var(--color-gold)] text-white rounded-xl p-4 shadow-[var(--shadow-warm-lg)]">
              <Utensils size={18} strokeWidth={1.5} className="mb-1" />
              <p className="font-sans text-[0.65rem] font-600 tracking-wide uppercase leading-tight">
                Farm-fresh<br />breakfast daily
              </p>
            </div>
          </div>

          {/* ── Right: Content ── */}
          <div>
            <span className="eyebrow">The Location</span>
            <h2
              id="location-heading"
              className="font-display text-[var(--color-bark)] mb-5"
            >
              Vermont, in Every{' '}
              <em className="italic text-[var(--color-sage)]">Season</em>
            </h2>
            {/* TODO: Replace with real copy about the B&B location and surroundings */}
            <p className="font-serif text-[var(--color-bark-light)] leading-relaxed mb-4">
              We're tucked into the heart of Vermont's most celebrated landscape —
              close enough to the village for a morning coffee run, remote enough
              to hear nothing but birdsong from your window.
            </p>
            <p className="font-serif text-[var(--color-stone)] leading-relaxed mb-10">
              Whatever brought you here — the foliage, the skiing, the hiking, or
              simply the need to exhale — Vermont rewards it in every season.
            </p>

            {/* Season highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
              {SEASONS.map(({ icon: Icon, label, description, color }) => (
                <div
                  key={label}
                  className="flex gap-4 p-4 rounded-lg bg-[var(--color-parchment)] border border-[var(--color-parchment-dark)] hover:border-[var(--color-parchment-dark)] hover:shadow-[var(--shadow-warm)] transition-shadow duration-200"
                >
                  <div className={`shrink-0 mt-0.5 ${color}`}>
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-sans text-sm font-600 text-[var(--color-bark)] mb-1">
                      {label}
                    </p>
                    <p className="font-sans text-xs text-[var(--color-stone)] leading-relaxed">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Link href="/things-to-do" className="btn btn-secondary">
              Explore Things To Do
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}