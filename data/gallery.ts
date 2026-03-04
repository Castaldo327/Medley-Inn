// ════════════════════════════════════════════════════════════════════════════
// GALLERY DATA
//
// TODO for client: Replace all image src values with real property photos.
//   • Place images in /public/images/gallery/ or use Cloudinary URLs
//   • Recommended dimensions:
//       Landscape: 1200×800px
//       Portrait:  800×1200px
//       Square:    1000×1000px
//   • Aim for 4–6 images per category
//   • First 9 images (featured: true) appear on the homepage
// ════════════════════════════════════════════════════════════════════════════

import type { GalleryImage } from '@/types';

export const galleryImages: GalleryImage[] = [
  // ─── Exterior / Property ─────────────────────────────────────────────────
  {
    id: 'ext-01',
    src: 'https://photos.zillowstatic.com/fp/d064ec8091a4066cdcf85651ff056c57-cc_ft_1536.webp', // TODO: Replace — front exterior of B&B
    alt: 'The inn in autumn — front exterior with maples in peak foliage',
    caption: 'Our 1847 farmhouse in peak fall foliage',
    category: 'exterior',
    width: 1200,
    height: 800,
  },
  {
    id: 'ext-02',
    src: 'https://photos.zillowstatic.com/fp/c92bf7a7ae92b584ddd3f9d54752dcac-uncropped_scaled_within_1536_1152.webp', // TODO: Replace — exterior
    alt: 'The inn in winter — snow-covered grounds',
    caption: 'A Maine winter morning',
    category: 'exterior',
    width: 1200,
    height: 800,
  },
  {
    id: 'ext-03',
    src: 'https://photos.zillowstatic.com/fp/0b2888004ca38c4b4c2c69b04d6a9fdf-uncropped_scaled_within_1536_1152.webp', // TODO: Replace — exterior summer
    alt: 'The inn in summer — flower gardens in full bloom',
    caption: 'Summer at the inn',
    category: 'exterior',
    width: 1200,
    height: 800,
  },

  // ─── Rooms ────────────────────────────────────────────────────────────────
  {
    id: 'room-01',
    src: 'https://photos.zillowstatic.com/fp/a9f734b4d391a80129f2fa96645a7eac-uncropped_scaled_within_1536_1152.webp', // TODO: Replace
    alt: 'The Loon Suite',
    caption: 'The Loon Suite',
    category: 'rooms',
    width: 1200,
    height: 800,
  },
  {
    id: 'room-02',
    src: 'https://photos.zillowstatic.com/fp/89a5141f56b587e88a615cb91cf1025b-uncropped_scaled_within_1536_1152.webp', // TODO: Replace
    alt: 'The Grouse Suite — private soaking tub',
    caption: 'Soaking tub in The Loon Suite',
    category: 'rooms',
    width: 1200,
    height: 800,
  },
  {
    id: 'room-03',
    src: 'https://photos.zillowstatic.com/fp/8a860435bd38e5db1f65ccc4ee920990-uncropped_scaled_within_1536_1152.webp', // TODO: Replace
    alt: 'The Grouse Room — queen bed and fireplace',
    caption: 'The Grouse Room',
    category: 'rooms',
    width: 1200,
    height: 800,
  },

  // ─── Common Areas ─────────────────────────────────────────────────────────
  {
    id: 'common-01',
    src: 'https://photos.zillowstatic.com/fp/554440bcaa23efde19d767a837b1b32a-uncropped_scaled_within_1536_1152.webp', // TODO: Replace — living room / sitting area
    alt: 'The parlor — original wide-plank floors and antique furnishings',
    caption: 'Our welcoming parlor',
    category: 'common-areas',
    width: 1200,
    height: 800,
  },
  {
    id: 'common-02',
    src: 'https://photos.zillowstatic.com/fp/4d6b38cfc63a1e6b930709b73a0a6ef7-uncropped_scaled_within_1536_1152.webp', // TODO: Replace — common area
    alt: 'The seaview sunroom porch',
    caption: 'Afternoon in the Sunroom',
    category: 'common-areas',
    width: 1200,
    height: 800,
  },

  // ─── Dining / Breakfast ───────────────────────────────────────────────────
  {
    id: 'dining-01',
    src: 'https://nyssaskitchen.com/wp-content/uploads/2017/10/savory-breakfast-pancakes-31-of-37-632x948.jpg', // TODO: Replace — breakfast spread
    alt: 'Morning breakfast spread — locally sourced eggs, fresh pastries, and Maine maple syrup',
    caption: 'Every morning starts with a full Maine breakfast',
    category: 'dining',
    width: 1200,
    height: 800,
  },
  {
    id: 'dining-02',
    src: 'https://photos.zillowstatic.com/fp/3a3662912922482affef27e9454537f6-uncropped_scaled_within_1536_1152.webp', // TODO: Replace — dining room
    alt: 'The dining room — sunlit and welcoming',
    caption: 'Our sunlit dining room',
    category: 'dining',
    width: 1200,
    height: 800,
  },

  // ─── Grounds / Gardens ────────────────────────────────────────────────────
  {
    id: 'grounds-01',
    src: 'https://photos.zillowstatic.com/fp/413f1ef8d8198c1337a324396ef234ba-uncropped_scaled_within_1536_1152.webp', // TODO: Replace — garden
    alt: 'The yard garden in full summer sun',
    caption: 'Our kitchen garden',
    category: 'grounds',
    width: 1200,
    height: 800,
  },
  {
    id: 'grounds-02',
    src: 'https://photos.zillowstatic.com/fp/bc72c870642c67fbf1e3791e7510cdbf-uncropped_scaled_within_1536_1152.webp', // TODO: Replace — grounds
    alt: 'The perrenial garden in full summer bloom',
    caption: 'Evening in the garden',
    category: 'grounds',
    width: 1200,
    height: 800,
  },

  // ─── Local Area ───────────────────────────────────────────────────────────
  {
    id: 'local-01',
    src: '', // TODO: Replace — Maine landscape
    alt: 'The quaint town of Camden Maine',
    caption: 'A short drive from the inn',
    category: 'local',
    width: 1200,
    height: 800,
  },
  {
    id: 'local-02',
    src: 'https://visitmaine.com/wp-content/uploads/2024/06/27340e3f-c735-4ff2-a36d-58bb4b6fcdbc-vtm701882dd5eb7c2a3b.jpg', // TODO: Replace — winter scene
    alt: 'Acadia National Park',
    caption: 'Pretty shit right here',
    category: 'local',
    width: 1200,
    height: 800,
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function getImagesByCategory(category: string): GalleryImage[] {
  return galleryImages.filter((img) => img.category === category);
}

export const galleryCategoryLabels: Record<string, string> = {
  'rooms':        'Rooms',
  'common-areas': 'Common Areas',
  'dining':       'Dining',
  'exterior':     'Exterior',
  'grounds':      'Grounds',
  'local':        'Local Area',
};