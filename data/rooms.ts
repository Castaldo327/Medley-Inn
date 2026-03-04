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
//     and use src like "/images/rooms/loon-suite/01.jpg"
//   • For production: Upload to Cloudinary and use the full URL, e.g.
//     "https://res.cloudinary.com/your-cloud-name/image/upload/v1/bnb/rooms/loon-suite/01.jpg"
//   • Recommended image dimensions: 1200×800px (3:2 ratio) for room shots
// ════════════════════════════════════════════════════════════════════════════

import type { Room } from '@/types';

export const rooms: Room[] = [
  {
    id: 'loon-suite',
    name: 'The Loon Suite',
    tagline: 'Tagline',
    description: `Description`,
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
        src: 'https://photos.zillowstatic.com/fp/a9f734b4d391a80129f2fa96645a7eac-uncropped_scaled_within_1536_1152.webp',
        alt: 'The Loon Suite',
        width: 1200,
        height: 800,
      },
      {
        src: 'https://photos.zillowstatic.com/fp/bd71706bf019224c52acbaafc71f10ed-uncropped_scaled_within_1536_1152.webp',
        alt: 'The Loon Suite',
        width: 1200,
        height: 800,
      },
      {
        src: 'https://photos.zillowstatic.com/fp/fcf3e528685dc22bd780cbe92181f00b-uncropped_scaled_within_1536_1152.webp',
        alt: 'The Loon Suite ',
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
    id: 'grouse-room',
    name: 'The Grouse Room',
    tagline: 'Tagline',
    description: `Description`,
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
        src: 'https://photos.zillowstatic.com/fp/89a5141f56b587e88a615cb91cf1025b-uncropped_scaled_within_1536_1152.webp',
        alt: 'The Grouse Room',
        width: 1200,
        height: 800,
      },
      {
        src: 'https://photos.zillowstatic.com/fp/25fa883f80821988110f84bc8d5e9cac-uncropped_scaled_within_1536_1152.webp',
        alt: 'The Grouse Room',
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
    id: 'mallard-loft',
    name: 'The Mallard Loft',
    tagline: 'Tagline',
    description: `Description`,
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
        src: 'https://photos.zillowstatic.com/fp/8a860435bd38e5db1f65ccc4ee920990-uncropped_scaled_within_1536_1152.webp',
        alt: 'The Mallard Loft — exposed beam ceiling and living area',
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