// ════════════════════════════════════════════════════════════════════════════
// THINGS TO DO PAGE — /things-to-do
// ════════════════════════════════════════════════════════════════════════════

import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Clock, ExternalLink } from 'lucide-react';
import { getFeaturedActivities, activityCategoryLabels } from '@/data/things-to-do';
import ActivityGrid from '@/components/things-to-do/ActivityGrid';

export const metadata: Metadata = {
  title: 'Things To Do',
  description:
    'Discover the best of Vermont from our doorstep. Hiking, skiing, foliage drives, farm-to-table dining, and more — all within minutes of the inn.',
};

export default function ThingsToDoPage() {
  const featured = getFeaturedActivities();

  return (
    <>
      {/* ── Page header ── */}
      <div className="page-header">
        <div className="container-site">
          <span className="eyebrow" style={{ color: 'var(--color-gold-light)' }}>
            Explore Vermont
          </span>
          <h1 className="mt-2 mb-3">Things To Do</h1>
          <p
            className="font-serif max-w-xl mx-auto leading-relaxed"
            style={{ color: 'rgba(245,240,232,0.75)' }}
          >
            Vermont rewards in every season. Here's our curated guide to
            everything within reach of the inn — from ridgeline hikes to
            hidden sugarhouses.
          </p>
        </div>
      </div>

      {/* ── Featured highlights strip ── */}
      {featured.length > 0 && (
        <section
          className="section bg-[var(--color-parchment)]"
          aria-labelledby="featured-activities-heading"
        >
          <div className="container-site">
            <span className="eyebrow">Staff Picks</span>
            <h2
              id="featured-activities-heading"
              className="font-display text-[var(--color-bark)] mb-8"
            >
              Not to Be Missed
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.slice(0, 6).map((activity) => {
                const hasDistance = activity.distanceMiles !== undefined || activity.distanceMinutes !== undefined;
                const imageSrc = activity.image
                  ?? 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&q=75';

                return (
                  <div
                    key={activity.id}
                    className="group relative overflow-hidden rounded-2xl shadow-[var(--shadow-warm)] hover:shadow-[var(--shadow-warm-xl)] transition-all duration-400 hover:-translate-y-1"
                  >
                    {/* Image */}
                    <div className="relative aspect-[3/2] overflow-hidden">
                      <Image
                        src={imageSrc}
                        alt={activity.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(44,30,18,0.75)] via-[rgba(44,30,18,0.15)] to-transparent" />

                      {/* Content overlaid on image */}
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <p className="font-sans text-[0.6rem] font-600 tracking-[0.15em] uppercase text-[var(--color-gold-light)] mb-1">
                          {activityCategoryLabels[activity.category]}
                        </p>
                        <h3 className="font-display text-xl text-[var(--color-cream)] leading-tight mb-2">
                          {activity.name}
                        </h3>
                        <div className="flex items-center gap-3">
                          {hasDistance && (
                            <span className="flex items-center gap-1 font-sans text-xs text-[rgba(245,240,232,0.75)]">
                              {activity.distanceMinutes !== undefined ? (
                                <>
                                  <Clock size={11} />
                                  {activity.distanceMinutes} min away
                                </>
                              ) : (
                                <>
                                  <MapPin size={11} />
                                  {activity.distanceMiles} mi
                                </>
                              )}
                            </span>
                          )}
                          {activity.website && (
                            <a
                              href={activity.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 font-sans text-xs text-[rgba(245,240,232,0.75)] hover:text-white transition-colors"
                            >
                              <ExternalLink size={10} />
                              Website
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── Full activity grid ── */}
      <section
        className="section bg-[var(--color-cream)]"
        aria-labelledby="all-activities-heading"
      >
        <div className="container-site">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <span className="eyebrow">The Full Guide</span>
              <h2
                id="all-activities-heading"
                className="font-display text-[var(--color-bark)]"
              >
                All Activities
              </h2>
            </div>
            <p className="font-serif text-sm text-[var(--color-stone)] max-w-xs sm:text-right leading-relaxed">
              Filter by category or season — or just browse and let Vermont
              surprise you.
            </p>
          </div>

          <ActivityGrid />
        </div>
      </section>

      {/* ── Host tip section ── */}
      <section className="section bg-[var(--color-parchment)]">
        <div className="container-site">
          <div className="max-w-2xl mx-auto text-center">
            <div
              className="w-12 h-12 rounded-full bg-[var(--color-sage)] flex items-center justify-center mx-auto mb-5"
              aria-hidden="true"
            >
              <span className="text-white text-xl">✦</span>
            </div>
            <span className="eyebrow justify-center">A Note from Your Hosts</span>
            <h2 className="font-display text-[var(--color-bark)] mt-2 mb-4">
              We Know This Valley
            </h2>
            {/* TODO: Replace with real hosts' personal recommendation note */}
            <p className="font-serif text-[var(--color-bark-light)] leading-relaxed mb-3">
              After years of living and exploring here, we&apos;ve discovered the
              places that don&apos;t make it into travel guides — the farm stand
              that opens on Thursday mornings, the summit trail with the best
              view of the valley, the restaurant that fills up fast and doesn&apos;t
              take reservations.
            </p>
            <p className="font-serif text-[var(--color-stone)] leading-relaxed mb-8">
              Ask us at breakfast. We love sharing this place.
            </p>
            <Link href="/contact" className="btn btn-secondary">
              Get in Touch Before You Arrive
            </Link>
          </div>
        </div>
      </section>

      {/* ── Bottom booking CTA ── */}
      <section className="py-16 bg-[var(--color-bark)]">
        <div className="container-site text-center">
          <p
            className="font-sans text-[0.65rem] font-600 tracking-[0.2em] uppercase mb-3"
            style={{ color: 'var(--color-gold-light)' }}
          >
            Ready to Explore?
          </p>
          <h2 className="font-display text-[var(--color-cream)] mb-4">
            Book Your Base Camp
          </h2>
          <p
            className="font-serif max-w-md mx-auto mb-8 leading-relaxed"
            style={{ color: 'rgba(245,240,232,0.7)' }}
          >
            The inn puts everything on this page within easy reach. Book a room
            and let Vermont do the rest.
          </p>
          <Link href="/rooms" className="btn btn-gold btn-lg">
            Check Availability
          </Link>
        </div>
      </section>
    </>
  );
}