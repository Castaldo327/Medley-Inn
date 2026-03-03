'use client';

// ════════════════════════════════════════════════════════════════════════════
// ACTIVITY GRID COMPONENT
// Filterable grid with category tabs and season filter toggle.
// ════════════════════════════════════════════════════════════════════════════

import { useState, useMemo } from 'react';
import { activities, activityCategoryLabels } from '@/data/things-to-do';
import ActivityCard from './ActivityCard';
import type { ActivityCategory, ActivitySeason } from '@/types';
import { cn } from '@/lib/utils';

type CategoryFilter = 'all' | ActivityCategory;
type SeasonFilter   = 'all' | ActivitySeason;

const CATEGORY_FILTERS: { value: CategoryFilter; label: string }[] = [
  { value: 'all',          label: 'All Activities' },
  { value: 'outdoor',      label: activityCategoryLabels['outdoor'] },
  { value: 'dining',       label: activityCategoryLabels['dining'] },
  { value: 'arts-culture', label: activityCategoryLabels['arts-culture'] },
  { value: 'shopping',     label: activityCategoryLabels['shopping'] },
  { value: 'family',       label: activityCategoryLabels['family'] },
];

const SEASON_FILTERS: { value: SeasonFilter; label: string; emoji: string }[] = [
  { value: 'all',    label: 'All Seasons', emoji: '🌿' },
  { value: 'spring', label: 'Spring',      emoji: '🌸' },
  { value: 'summer', label: 'Summer',      emoji: '☀️' },
  { value: 'fall',   label: 'Fall',        emoji: '🍂' },
  { value: 'winter', label: 'Winter',      emoji: '❄️' },
];

export default function ActivityGrid() {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [seasonFilter,   setSeasonFilter]   = useState<SeasonFilter>('all');

  const filtered = useMemo(() => {
    return activities.filter((a) => {
      const matchesCategory = categoryFilter === 'all' || a.category === categoryFilter;
      const matchesSeason   = seasonFilter === 'all'
        || a.seasons.includes(seasonFilter)
        || a.seasons.includes('year-round');
      return matchesCategory && matchesSeason;
    });
  }, [categoryFilter, seasonFilter]);

  // Only show category tabs that have activities
  const visibleCategories = CATEGORY_FILTERS.filter(({ value }) => {
    if (value === 'all') return true;
    return activities.some((a) => a.category === value);
  });

  return (
    <div>
      {/* ── Filters bar ── */}
      <div className="space-y-4 mb-10">

        {/* Category tabs */}
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter by category"
        >
          {visibleCategories.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={categoryFilter === value}
              onClick={() => setCategoryFilter(value)}
              className={cn(
                'px-4 py-2 rounded-full font-sans text-sm transition-all duration-200',
                categoryFilter === value
                  ? 'bg-[var(--color-bark)] text-[var(--color-cream)] shadow-[var(--shadow-warm)]'
                  : 'bg-[var(--color-parchment)] text-[var(--color-stone)] hover:bg-[var(--color-parchment-dark)] hover:text-[var(--color-bark)]'
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Season pills */}
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter by season"
        >
          {SEASON_FILTERS.map(({ value, label, emoji }) => (
            <button
              key={value}
              type="button"
              aria-pressed={seasonFilter === value}
              onClick={() => setSeasonFilter(value)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-full font-sans text-xs transition-all duration-200 border',
                seasonFilter === value
                  ? 'bg-[var(--color-sage)] border-[var(--color-sage)] text-white'
                  : 'bg-transparent border-[var(--color-parchment-dark)] text-[var(--color-stone)] hover:border-[var(--color-sage-light)] hover:text-[var(--color-bark)]'
              )}
            >
              <span role="img" aria-hidden="true">{emoji}</span>
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Result count ── */}
      <p className="font-sans text-xs text-[var(--color-stone)] mb-6">
        {filtered.length === 0
          ? 'No activities match these filters'
          : `${filtered.length} ${filtered.length === 1 ? 'activity' : 'activities'} found`
        }
        {(categoryFilter !== 'all' || seasonFilter !== 'all') && (
          <button
            type="button"
            onClick={() => { setCategoryFilter('all'); setSeasonFilter('all'); }}
            className="ml-3 text-[var(--color-sage-dark)] underline underline-offset-2 hover:text-[var(--color-bark)] transition-colors"
          >
            Clear filters
          </button>
        )}
      </p>

      {/* ── Grid ── */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="font-display text-2xl text-[var(--color-bark)] mb-2">
            Nothing here yet
          </p>
          <p className="font-sans text-sm text-[var(--color-stone)] mb-4">
            Try a different season or category.
          </p>
          <button
            type="button"
            onClick={() => { setCategoryFilter('all'); setSeasonFilter('all'); }}
            className="btn btn-secondary btn-sm"
          >
            Show All Activities
          </button>
        </div>
      )}
    </div>
  );
}