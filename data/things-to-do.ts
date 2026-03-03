// ════════════════════════════════════════════════════════════════════════════
// THINGS TO DO DATA
//
// TODO for client: Replace with real local attractions near the B&B.
//   1. Update distanceMiles / distanceMinutes from actual B&B location
//   2. Add real website URLs
//   3. Replace image src values with real photos
//   4. Add/remove activities to reflect what's actually nearby
//
// IMAGE NOTES:
//   • Place activity photos in /public/images/things-to-do/<activity-id>.jpg
//   • Recommended size: 800×600px
// ════════════════════════════════════════════════════════════════════════════

import type { Activity } from '@/types';

export const activities: Activity[] = [
  // ─── Outdoor ────────────────────────────────────────────────────────────
  {
    id: 'hiking-long-trail',
    name: 'Long Trail Hiking',
    description:
      "Vermont's famous Long Trail runs right through the area, offering everything from gentle ridge walks to challenging summit hikes. The nearest trailhead is just minutes from the inn.",
    category: 'outdoor',
    seasons: ['spring', 'summer', 'fall'],
    distanceMiles: 2.4,      // TODO: Update from actual B&B location
    distanceMinutes: 8,
    website: 'https://www.greenmountainclub.org', // TODO: Verify/update URL
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80', // TODO: Replace with real photo
    featured: true,
  },
  {
    id: 'skiing-stowe',
    name: 'Stowe Mountain Resort',
    description:
      'World-class skiing and snowboarding just a short drive away. Stowe offers 116 trails across two mountains, with terrain for every ability level.',
    category: 'outdoor',
    seasons: ['winter'],
    distanceMiles: 8.5,      // TODO: Update
    distanceMinutes: 18,
    website: 'https://www.stowe.com',
    image: 'https://images.unsplash.com/photo-1548108438-b74e3efb60c9?w=800&q=80', // TODO: Replace
    featured: true,
  },
  {
    id: 'kayaking-lake',
    name: 'Lake Champlain Kayaking',
    description:
      "Paddle the calm waters of Lake Champlain with stunning views of the Adirondacks to the west and Vermont's Green Mountains to the east. Rentals available at the marina.",
    category: 'outdoor',
    seasons: ['spring', 'summer', 'fall'],
    distanceMiles: 14,       // TODO: Update
    distanceMinutes: 25,
    website: undefined,      // TODO: Add local outfitter website
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80', // TODO: Replace
    featured: false,
  },
  {
    id: 'cycling-rail-trail',
    name: 'Rail Trail Cycling',
    description:
      'The paved rail trail winds through covered bridges and farmland, perfect for a leisurely bike ride. We have complimentary bikes available for guests.',
    category: 'outdoor',
    seasons: ['spring', 'summer', 'fall'],
    distanceMiles: 0.5,      // TODO: Update
    distanceMinutes: 2,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80', // TODO: Replace
    featured: true,
  },
  {
    id: 'foliage-driving-tour',
    name: 'Fall Foliage Driving Tour',
    description:
      'We provide a curated map of the best foliage viewing roads in the region — covered bridges, farm stands, and summit outlooks included.',
    category: 'outdoor',
    seasons: ['fall'],
    distanceMiles: 0,
    distanceMinutes: 0,
    image: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&q=80', // TODO: Replace
    featured: true,
  },

  // ─── Dining ─────────────────────────────────────────────────────────────
  {
    id: 'village-farmers-market',
    name: "Village Farmers' Market",
    description:
      'Every Saturday morning, local farmers and artisans gather in the village green. Fresh produce, maple syrup, artisan cheeses, and handcrafted goods.',
    category: 'dining',
    seasons: ['spring', 'summer', 'fall'],
    distanceMiles: 1.2,      // TODO: Update
    distanceMinutes: 5,
    image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&q=80', // TODO: Replace
    featured: false,
  },
  {
    id: 'local-brewery',
    name: 'Local Craft Brewery',
    description:
      "Vermont has more craft breweries per capita than any other state. Our favorite local spot is just down the road — ask us for a recommendation and we'll call ahead for you.",
    category: 'dining',
    seasons: ['year-round'],
    distanceMiles: 3.0,      // TODO: Update with real brewery
    distanceMinutes: 8,
    website: undefined,      // TODO: Add real brewery URL
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&q=80', // TODO: Replace
    featured: false,
  },

  // ─── Arts & Culture ─────────────────────────────────────────────────────
  {
    id: 'shelburne-museum',
    name: 'Shelburne Museum',
    description:
      'One of the most diverse collections of American art and folk art in the country, spread across 45 acres and 39 historic structures.',
    category: 'arts-culture',
    seasons: ['spring', 'summer', 'fall'],
    distanceMiles: 22,       // TODO: Update
    distanceMinutes: 40,
    website: 'https://shelburnemuseum.org',
    image: 'https://images.unsplash.com/photo-1565060169194-19fabf63012c?w=800&q=80', // TODO: Replace
    featured: false,
  },
  {
    id: 'local-art-galleries',
    name: 'Village Art Galleries',
    description:
      'The village is home to a half-dozen independent galleries showcasing Vermont painters, sculptors, and potters. Perfect for an afternoon stroll.',
    category: 'arts-culture',
    seasons: ['year-round'],
    distanceMiles: 1.0,      // TODO: Update
    distanceMinutes: 4,
    image: 'https://images.unsplash.com/photo-1578926078693-4b2c1e6b69db?w=800&q=80', // TODO: Replace
    featured: false,
  },

  // ─── Shopping ───────────────────────────────────────────────────────────
  {
    id: 'general-store',
    name: 'Historic General Store',
    description:
      "A Vermont institution since 1827. Pick up local maple products, artisan preserves, and Vermont-made gifts. Don't miss the penny candy barrel.",
    category: 'shopping',
    seasons: ['year-round'],
    distanceMiles: 0.8,      // TODO: Update
    distanceMinutes: 3,
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80', // TODO: Replace
    featured: false,
  },

  // ─── Family ─────────────────────────────────────────────────────────────
  {
    id: 'maple-sugaring',
    name: 'Maple Sugaring Tour',
    description:
      "In late winter and early spring, visit a working sugarhouse to see how Vermont's famous maple syrup is made. Pancake breakfasts included at most farms.",
    category: 'family',
    seasons: ['winter', 'spring'],
    distanceMiles: 4.5,      // TODO: Update
    distanceMinutes: 10,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&q=80', // TODO: Replace
    featured: true,
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function getActivitiesByCategory(category: string): Activity[] {
  return activities.filter((a) => a.category === category);
}

export function getFeaturedActivities(): Activity[] {
  return activities.filter((a) => a.featured);
}

export const activityCategoryLabels: Record<string, string> = {
  outdoor: 'Outdoor Adventures',
  dining: 'Food & Drink',
  'arts-culture': 'Arts & Culture',
  shopping: 'Shopping',
  seasonal: 'Seasonal',
  family: 'Family Fun',
};