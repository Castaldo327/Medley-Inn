// ════════════════════════════════════════════════════════════════════════════
// ROOMS DATA
//
// TODO for client: Replace the following for each room:
//   1. name, tagline, description — with actual room copy
//   2. pricePerNight             — with real nightly rates
//   3. maxGuests, bedType, beds, baths, squareFeet
//   4. amenities                 — add/remove to match actual room features
//   5. images[].src              — point to real photos (see image notes below)
//
// IMAGE NOTES:
//   • During development: Place images in /public/images/rooms/<room-id>/
//     and use src like "/images/rooms/maple-suite/01.jpg"
//   • For production: Upload to Cloudinary and use the full URL, e.g.
//     "https://res.cloudinary.com/your-cloud-name/image/upload/v1/bnb/rooms/maple-suite/01.jpg"
//   • Recommended image dimensions: 1200×800px (3:2 ratio) for room shots
// ════════════════════════════════════════════════════════════════════════════

import type { Room } from '@/types';

export const rooms: Room[] = [
  {
    id: 'maple-suite',
    name: 'The Maple Suite',
    tagline: 'Spacious king suite with mountain views and a private soaking tub',
    description: `Wake up to sweeping views of the Green Mountains from our most coveted room. The Maple Suite features hand-hewn timber accents, a king-sized bed dressed in locally-sourced linen, and a private soaking tub positioned to capture the morning light filtering through the maples.

Floor-to-ceiling windows frame the pastoral Vermont landscape in every season — fiery foliage in fall, a snow-dusted valley in winter, and the vivid greens of spring and summer.

Breakfast is served in your room or in our dining room each morning, featuring produce from our kitchen garden and eggs from our small flock.`,
    pricePerNight: 285,   // TODO: Replace with actual rate
    maxGuests: 2,
    bedType: 'King',
    beds: 1,
    baths: 1,
    squareFeet: 480,       // TODO: Replace with actual sq footage
    amenities: [
      { icon: 'Bath',         label: 'Private soaking tub' },
      { icon: 'Wifi',         label: 'Free high-speed Wi-Fi' },
      { icon: 'Mountain',     label: 'Mountain views' },
      { icon: 'Coffee',       label: 'In-room coffee & tea' },
      { icon: 'Utensils',     label: 'Full breakfast included' },
      { icon: 'Wind',         label: 'Air conditioning' },
      { icon: 'Flame',        label: 'Gas fireplace' },
      { icon: 'Tv',           label: 'Smart TV' },
      { icon: 'ParkingSquare', label: 'Free parking' },
    ],
    images: [
      // TODO: Replace all src values with real room photos
      {
        src: 'https://photos.zillowstatic.com/fp/d064ec8091a4066cdcf85651ff056c57-cc_ft_1536.webp',
        alt: 'The Maple Suite — king bed with mountain view',
        width: 1200,
        height: 800,
      },
      {
        src: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1200&q=80',
        alt: 'The Maple Suite — private soaking tub',
        width: 1200,
        height: 800,
      },
      {
        src: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&q=80',
        alt: 'The Maple Suite — sitting area',
        width: 1200,
        height: 800,
      },
    ],
    featured: true,
    available: true,
    checkInTime: '3:00 PM',
    checkOutTime: '11:00 AM',
  },

  {
    id: 'birch-room',
    name: 'The Birch Room',
    tagline: 'Cozy queen room with a wood-burning fireplace and garden views',
    description: `Named for the stand of white birch trees visible from its windows, this intimate room is a study in Vermont simplicity. A hand-quilted coverlet tops the queen bed, and the wood-burning fireplace crackles to life on cool evenings.

The Birch Room is perfect for couples seeking a quiet retreat — close enough to the village for a morning coffee run, yet secluded enough to truly unwind.`,
    pricePerNight: 215,   // TODO: Replace with actual rate
    maxGuests: 2,
    bedType: 'Queen',
    beds: 1,
    baths: 1,
    squareFeet: 320,      // TODO: Replace with actual sq footage
    amenities: [
      { icon: 'Flame',        label: 'Wood-burning fireplace' },
      { icon: 'Wifi',         label: 'Free high-speed Wi-Fi' },
      { icon: 'Flower2',      label: 'Garden views' },
      { icon: 'Coffee',       label: 'In-room coffee & tea' },
      { icon: 'Utensils',     label: 'Full breakfast included' },
      { icon: 'Wind',         label: 'Air conditioning' },
      { icon: 'Tv',           label: 'Smart TV' },
      { icon: 'ParkingSquare', label: 'Free parking' },
    ],
    images: [
      // TODO: Replace all src values with real room photos
      {
        src: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80',
        alt: 'The Birch Room — queen bed and fireplace',
        width: 1200,
        height: 800,
      },
      {
        src: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=1200&q=80',
        alt: 'The Birch Room — window with garden view',
        width: 1200,
        height: 800,
      },
    ],
    featured: true,
    available: true,
    checkInTime: '3:00 PM',
    checkOutTime: '11:00 AM',
  },

  {
    id: 'cedar-loft',
    name: 'The Cedar Loft',
    tagline: 'Charming two-level loft suite with exposed beams, perfect for a longer stay',
    description: `The Cedar Loft is our most unique offering — a two-level suite with original exposed cedar beams, a sleeping loft above a cozy living area with a pullout sofa. Ideal for two guests who want extra space, or for a solo traveler looking for a true home-away-from-home.

The loft features a small kitchenette stocked with Vermont snacks, making it ideal for guests staying three or more nights.`,
    pricePerNight: 255,   // TODO: Replace with actual rate
    maxGuests: 3,
    bedType: 'Queen',
    beds: 2,              // 1 queen in loft + 1 pullout sofa
    baths: 1,
    squareFeet: 520,      // TODO: Replace with actual sq footage
    amenities: [
      { icon: 'Home',         label: 'Private kitchenette' },
      { icon: 'Wifi',         label: 'Free high-speed Wi-Fi' },
      { icon: 'Layers',       label: 'Two-level loft layout' },
      { icon: 'Coffee',       label: 'In-room coffee & tea' },
      { icon: 'Utensils',     label: 'Full breakfast included' },
      { icon: 'Wind',         label: 'Air conditioning' },
      { icon: 'Flame',        label: 'Gas fireplace' },
      { icon: 'Tv',           label: 'Smart TV' },
      { icon: 'ParkingSquare', label: 'Free parking' },
    ],
    images: [
      // TODO: Replace all src values with real room photos
      {
        src: 'https://images.unsplash.com/photo-1601918774516-a0e0d80b7b9e?w=1200&q=80',
        alt: 'The Cedar Loft — exposed beam ceiling and living area',
        width: 1200,
        height: 800,
      },
      {
        src: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1200&q=80',
        alt: 'The Cedar Loft — sleeping loft',
        width: 1200,
        height: 800,
      },
    ],
    featured: false,
    available: true,
    checkInTime: '3:00 PM',
    checkOutTime: '11:00 AM',
  },

  {
    id: 'garden-room',
    name: 'The Garden Room',
    tagline: 'Ground-floor room with a private patio overlooking the perennial garden',
    description: `Step directly onto your private stone patio and into the garden from this thoughtfully appointed ground-floor room. The Garden Room is accessible-friendly and features wide doorways, a roll-in shower, and a private patio surrounded by lavender and heirloom roses.

A peaceful retreat in any season — mornings with coffee among the flowers, evenings with a glass of local wine under the stars.`,
    pricePerNight: 195,   // TODO: Replace with actual rate
    maxGuests: 2,
    bedType: 'Queen',
    beds: 1,
    baths: 1,
    squareFeet: 350,      // TODO: Replace with actual sq footage
    amenities: [
      { icon: 'Flower2',      label: 'Private garden patio' },
      { icon: 'Wifi',         label: 'Free high-speed Wi-Fi' },
      { icon: 'Accessibility', label: 'Accessible room' },
      { icon: 'Coffee',       label: 'In-room coffee & tea' },
      { icon: 'Utensils',     label: 'Full breakfast included' },
      { icon: 'Wind',         label: 'Air conditioning' },
      { icon: 'Tv',           label: 'Smart TV' },
      { icon: 'ParkingSquare', label: 'Free parking' },
    ],
    images: [
      // TODO: Replace all src values with real room photos
      {
        src: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&q=80',
        alt: 'The Garden Room — queen bed',
        width: 1200,
        height: 800,
      },
      {
        src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
        alt: 'The Garden Room — private patio',
        width: 1200,
        height: 800,
      },
    ],
    featured: false,
    available: true,
    checkInTime: '3:00 PM',
    checkOutTime: '11:00 AM',
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function getRoomById(id: string): Room | undefined {
  return rooms.find((r) => r.id === id);
}

export function getFeaturedRooms(): Room[] {
  return rooms.filter((r) => r.featured && r.available);
}

export function getAvailableRooms(): Room[] {
  return rooms.filter((r) => r.available);
}