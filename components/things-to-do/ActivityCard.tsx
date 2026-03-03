// ════════════════════════════════════════════════════════════════════════════
// ACTIVITY CARD COMPONENT
// Used in the Things To Do page grid.
// ════════════════════════════════════════════════════════════════════════════

import Image from 'next/image';
import { MapPin, Clock, ExternalLink } from 'lucide-react';
import type { Activity, ActivitySeason } from '@/types';
import { cn } from '@/lib/utils';

// ─── Season pill colours ──────────────────────────────────────────────────────

const SEASON_STYLES: Record<ActivitySeason, { label: string; className: string }> = {
  spring:      { label: 'Spring',     className: 'bg-[rgba(122,140,110,0.15)] text-[var(--color-sage-dark)]' },
  summer:      { label: 'Summer',     className: 'bg-[rgba(196,151,58,0.15)]  text-[#7A5A1A]' },
  fall:        { label: 'Fall',       className: 'bg-[rgba(179,90,31,0.15)]   text-[#7A3A0A]' },
  winter:      { label: 'Winter',     className: 'bg-[rgba(91,143,168,0.15)]  text-[#2A5A70]' },
  'year-round':{ label: 'Year-round', className: 'bg-[rgba(74,55,40,0.1)]    text-[var(--color-bark-light)]' },
};

// ─── Fallback image per category ─────────────────────────────────────────────

const CATEGORY_FALLBACK: Record<string, string> = {
  outdoor:       'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=75',
  dining:        'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=800&q=75',
  'arts-culture':'https://images.unsplash.com/photo-1578926078693-4b2c1e6b69db?w=800&q=75',
  shopping:      'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=75',
  seasonal:      'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&q=75',
  family:        'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&q=75',
};

// ─── Component ────────────────────────────────────────────────────────────────

interface ActivityCardProps {
  activity: Activity;
}

export default function ActivityCard({ activity }: ActivityCardProps) {
  const imageSrc = activity.image ?? CATEGORY_FALLBACK[activity.category] ?? CATEGORY_FALLBACK.outdoor;
  const hasDistance = activity.distanceMiles !== undefined || activity.distanceMinutes !== undefined;

  return (
    <article className="group bg-white rounded-2xl overflow-hidden shadow-[var(--shadow-warm)] hover:shadow-[var(--shadow-warm-xl)] transition-all duration-400 hover:-translate-y-1 flex flex-col">

      {/* Image */}
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={imageSrc}
          alt={activity.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(44,30,18,0.3)] to-transparent" />

        {/* Distance badge — bottom left */}
        {hasDistance && (
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-[rgba(245,240,232,0.92)] backdrop-blur-sm rounded-lg px-2.5 py-1.5">
            {activity.distanceMinutes !== undefined ? (
              <>
                <Clock size={11} className="text-[var(--color-sage)]" />
                <span className="font-sans text-xs font-600 text-[var(--color-bark)]">
                  {activity.distanceMinutes} min
                </span>
              </>
            ) : (
              <>
                <MapPin size={11} className="text-[var(--color-sage)]" />
                <span className="font-sans text-xs font-600 text-[var(--color-bark)]">
                  {activity.distanceMiles} mi
                </span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">

        {/* Season pills */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {activity.seasons.map((s) => (
            <span
              key={s}
              className={cn('badge text-[0.6rem]', SEASON_STYLES[s].className)}
            >
              {SEASON_STYLES[s].label}
            </span>
          ))}
        </div>

        {/* Name */}
        <h3 className="font-display text-xl text-[var(--color-bark)] leading-tight mb-2">
          {activity.name}
        </h3>

        {/* Description */}
        <p className="font-sans text-sm text-[var(--color-stone)] leading-relaxed flex-1 mb-4">
          {activity.description}
        </p>

        {/* Footer */}
        {activity.website && (
          <a
            href={activity.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-sans text-xs font-600 text-[var(--color-sage-dark)] hover:text-[var(--color-bark)] transition-colors duration-150 mt-auto"
          >
            Visit Website
            <ExternalLink size={11} />
          </a>
        )}
      </div>
    </article>
  );
}