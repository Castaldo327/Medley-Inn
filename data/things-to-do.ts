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
    name: 'Mount Battie Hiking',
    description:
      "Camden's iconic Mount Battie offers breathtaking 360° views of Penobscot Bay and the surrounding islands. Hike up via the Nature Trail or drive the scenic toll road to the summit tower.",
    category: 'outdoor',
    seasons: ['spring', 'summer', 'fall'],
    distanceMiles: 1.2,      // TODO: Update from actual B&B location
    distanceMinutes: 5,
    website: 'https://www.maine.gov/dacf/parks/park_passes_fees_rules/camden_hills.shtml', // TODO: Verify/update URL
    image: 'https://unnecessaryclimb.wordpress.com/wp-content/uploads/2025/08/1000000689.jpg?w=2048', // TODO: Replace with real photo
    featured: true,
  },
  {
    id: 'skiing-Linconsville',
    name: 'Camden Snow Bowl',
    description:
      'The only ski area in the US with a ocean view, Camden Snow Bowl offers skiing, snowboarding, tubing, and ice skating just minutes from downtown. A beloved local gem with trails for all abilities.',
    category: 'outdoor',
    seasons: ['winter'],
    distanceMiles: 3.5,      // TODO: Update
    distanceMinutes: 10,
    website: 'https://www.camdensnowbowl.com',
    image: 'https://www.countryinnmaine.com/wp-content/uploads/2019/11/Camden-Snow-Bowl-2.png', // TODO: Replace
    featured: true,
  },
  {
    id: 'kayaking-lake',
    name: 'Penobscot Bay Sea Kayaking',
    description:
      "Paddle the stunning waters of Penobscot Bay, weaving between spruce-covered islands and watching for seals and seabirds. Several local outfitters offer rentals and guided tours right from Camden Harbor.",
    category: 'outdoor',
    seasons: ['spring', 'summer', 'fall'],
    distanceMiles: 0.5,       // TODO: Update
    distanceMinutes: 3,
    website: undefined,      // TODO: Add local outfitter website
    image: 'https://images.imagerenderer.com/images-medium-large-5/a-man-sea-kayaks-in-penobscot-bay-abrahm-lustgarten.jpg', // TODO: Replace
    featured: false,
  },
  {
    id: 'cycling-rail-trail',
    name: 'Coastal Cycling',
    description:
      'Explore the stunning mid-coast Maine scenery by bike. Route 1 and the surrounding back roads wind past harbors, farms, and lighthouses. We have complimentary bikes available for guests.',
    category: 'outdoor',
    seasons: ['spring', 'summer', 'fall'],
    distanceMiles: 0.5,      // TODO: Update
    distanceMinutes: 2,
    image: 'https://summerfeet.net/wp-content/uploads/2025/01/schoodic.jpeg', // TODO: Replace
    featured: true,
  },
  {
    id: 'foliage-driving-tour',
    name: 'Fall Foliage Driving Tour',
    description:
      "We provide a curated map of the best foliage viewing roads along Maine's mid-coast — coastal overlooks, covered bridges near the Damariscotta region, farm stands, and summit views from the Camden Hills.",
    category: 'outdoor',
    seasons: ['fall'],
    distanceMiles: 0,
    distanceMinutes: 0,
    image: 'https://wolfcoveinn.com/_next/image?url=https%3A%2F%2Fmedia-bridge.thinkreservations.com%2Fthink-web-media%2Fhotels%2F447843619417%2F60624616-fd4b-4894-843e-199ee7afe6fb%2Fwci-blog-rangeley-maine-autumn.jpg&w=1200&q=75', // TODO: Replace
    featured: true,
  },

  // ─── Dining ─────────────────────────────────────────────────────────────
  {
    id: 'village-farmers-market',
    name: "Camden Farmers' Market",
    description:
      "Every Saturday morning (and Wednesday in summer), local farmers and artisans gather at the Knox Mill. Fresh produce, wild Maine blueberries, artisan cheeses, smoked fish, and handcrafted goods.",
    category: 'dining',
    seasons: ['spring', 'summer', 'fall'],
    distanceMiles: 0.7,      // TODO: Update
    distanceMinutes: 3,
    image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&q=80', // TODO: Replace
    featured: false,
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