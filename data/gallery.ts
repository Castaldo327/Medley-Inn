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
    src: 'https://photos.zillowstatic.com/fp/d064ec8091a4066cdcf85651ff056c57-cc_ft_1536.webp', // TODO: Replace — exterior
    alt: 'The inn in winter — snow-covered grounds',
    caption: 'A Vermont winter morning',
    category: 'exterior',
    width: 1200,
    height: 800,
  },
  {
    id: 'ext-03',
    src: 'https://photos.zillowstatic.com/fp/d064ec8091a4066cdcf85651ff056c57-cc_ft_1536.webp', // TODO: Replace — exterior summer
    alt: 'The inn in summer — flower gardens in full bloom',
    caption: 'Summer at the inn',
    category: 'exterior',
    width: 1200,
    height: 800,
  },

  // ─── Rooms ────────────────────────────────────────────────────────────────
  {
    id: 'room-01',
    src: 'https://photos.zillowstatic.com/fp/d064ec8091a4066cdcf85651ff056c57-cc_ft_1536.webp', // TODO: Replace
    alt: 'The Maple Suite — king bed with mountain views',
    caption: 'The Maple Suite',
    category: 'rooms',
    width: 1200,
    height: 800,
  },
  {
    id: 'room-02',
    src: 'https://photos.zillowstatic.com/fp/d064ec8091a4066cdcf85651ff056c57-cc_ft_1536.webp', // TODO: Replace
    alt: 'The Maple Suite — private soaking tub',
    caption: 'Soaking tub in The Maple Suite',
    category: 'rooms',
    width: 1200,
    height: 800,
  },
  {
    id: 'room-03',
    src: 'https://photos.zillowstatic.com/fp/d064ec8091a4066cdcf85651ff056c57-cc_ft_1536.webp', // TODO: Replace
    alt: 'The Birch Room — queen bed and fireplace',
    caption: 'The Birch Room',
    category: 'rooms',
    width: 1200,
    height: 800,
  },
  {
    id: 'room-04',
    src: 'https://photos.zillowstatic.com/fp/d064ec8091a4066cdcf85651ff056c57-cc_ft_1536.webp', // TODO: Replace
    alt: 'The Garden Room — bright and airy',
    caption: 'The Garden Room',
    category: 'rooms',
    width: 1200,
    height: 800,
  },

  // ─── Common Areas ─────────────────────────────────────────────────────────
  {
    id: 'common-01',
    src: 'https://photos.zillowstatic.com/fp/d064ec8091a4066cdcf85651ff056c57-cc_ft_1536.webp', // TODO: Replace — living room / sitting area
    alt: 'The parlor — original wide-plank floors and antique furnishings',
    caption: 'Our welcoming parlor',
    category: 'common-areas',
    width: 1200,
    height: 800,
  },
  {
    id: 'common-02',
    src: 'https://photos.zillowstatic.com/fp/d064ec8091a4066cdcf85651ff056c57-cc_ft_1536.webp', // TODO: Replace — common area
    alt: 'The wraparound porch — rocking chairs and mountain views',
    caption: 'Afternoon on the porch',
    category: 'common-areas',
    width: 1200,
    height: 800,
  },

  // ─── Dining / Breakfast ───────────────────────────────────────────────────
  {
    id: 'dining-01',
    src: 'https://photos.zillowstatic.com/fp/d064ec8091a4066cdcf85651ff056c57-cc_ft_1536.webp', // TODO: Replace — breakfast spread
    alt: 'Morning breakfast spread — locally sourced eggs, fresh pastries, and Vermont maple syrup',
    caption: 'Every morning starts with a full Vermont breakfast',
    category: 'dining',
    width: 1200,
    height: 800,
  },
  {
    id: 'dining-02',
    src: 'https://photos.zillowstatic.com/fp/d064ec8091a4066cdcf85651ff056c57-cc_ft_1536.webp', // TODO: Replace — dining room
    alt: 'The dining room — sunlit and welcoming',
    caption: 'Our sunlit dining room',
    category: 'dining',
    width: 1200,
    height: 800,
  },

  // ─── Grounds / Gardens ────────────────────────────────────────────────────
  {
    id: 'grounds-01',
    src: 'https://photos.zillowstatic.com/fp/d064ec8091a4066cdcf85651ff056c57-cc_ft_1536.webp', // TODO: Replace — garden
    alt: 'The perennial garden in full summer bloom',
    caption: 'Our kitchen garden',
    category: 'grounds',
    width: 1200,
    height: 800,
  },
  {
    id: 'grounds-02',
    src: 'https://photos.zillowstatic.com/fp/d064ec8091a4066cdcf85651ff056c57-cc_ft_1536.webp', // TODO: Replace — grounds
    alt: 'The stone terrace overlooking the meadow',
    caption: 'Evening on the terrace',
    category: 'grounds',
    width: 1200,
    height: 800,
  },

  // ─── Local Area ───────────────────────────────────────────────────────────
  {
    id: 'local-01',
    src: 'https://photos.zillowstatic.com/fp/d064ec8091a4066cdcf85651ff056c57-cc_ft_1536.webp', // TODO: Replace — Vermont landscape
    alt: 'Vermont fall foliage — rolling hills and valley farms',
    caption: 'Peak foliage, minutes from the inn',
    category: 'local',
    width: 1200,
    height: 800,
  },
  {
    id: 'local-02',
    src: 'https://photos.zillowstatic.com/fp/d064ec8091a4066cdcf85651ff056c57-cc_ft_1536.webp', // TODO: Replace — winter scene
    alt: 'Fresh snow on the mountain — ski season arrives',
    caption: 'Ski season at Stowe',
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