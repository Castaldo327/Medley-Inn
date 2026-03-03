// ════════════════════════════════════════════════════════════════════════════
// TESTIMONIALS DATA
//
// TODO for client: Replace with real guest reviews.
//   • Copy from Google Reviews, TripAdvisor, or Booking.com
//   • Get written permission from guests before using full names
//   • Update 'source' to reflect where the review came from
// ════════════════════════════════════════════════════════════════════════════

import type { Testimonial } from '@/types';

export const testimonials: Testimonial[] = [
  {
    id: 'review-01',
    guestName: 'Sarah & Tom M.',          // TODO: Replace with real guest name
    location: 'Boston, MA',
    rating: 5,
    text: "We've stayed at many B&Bs in New England, but this one is truly special. The breakfast alone is worth the trip — everything locally sourced, beautifully prepared, and served with genuine warmth. We'll be back every fall.",
    date: '2024-10-15',                   // TODO: Update with real review date
    source: 'google',
    roomStayed: 'maple-suite',
  },
  {
    id: 'review-02',
    guestName: 'James R.',
    location: 'New York, NY',
    rating: 5,
    text: "The Birch Room was cozy, spotlessly clean, and that fireplace on a rainy October evening was perfection. Our hosts went out of their way to recommend a fantastic little restaurant in the village. Can't ask for more.",
    date: '2024-10-08',
    source: 'tripadvisor',
    roomStayed: 'birch-room',
  },
  {
    id: 'review-03',
    guestName: 'Lisa K.',
    location: 'Montreal, QC',
    rating: 5,
    text: "Arrived exhausted from a long drive and left feeling completely restored. The attention to detail is extraordinary — fresh flowers, quality linens, and a host who clearly loves what she does. The garden patio was our favourite morning spot.",
    date: '2024-09-22',
    source: 'booking.com',
    roomStayed: 'garden-room',
  },
  {
    id: 'review-04',
    guestName: 'David & Carol W.',
    location: 'Philadelphia, PA',
    rating: 5,
    text: "We booked the Cedar Loft for our anniversary weekend and it exceeded every expectation. The two-level layout is charming, the kitchenette was stocked with local treats, and we had total privacy. We slept better than we have in years.",
    date: '2024-08-14',
    source: 'google',
    roomStayed: 'cedar-loft',
  },
  {
    id: 'review-05',
    guestName: 'Emma T.',
    location: 'Burlington, VT',
    rating: 5,
    text: "Even as a Vermonter I was blown away. Perfect base for hiking — trail maps, packed lunches offered, the works. The views from the Maple Suite in the morning are unforgettable.",
    date: '2024-07-03',
    source: 'google',
    roomStayed: 'maple-suite',
  },
  {
    id: 'review-06',
    guestName: 'Michael P.',
    location: 'Chicago, IL',
    rating: 5,
    text: "My wife and I have been coming back for three years running. There's nowhere else we'd rather be in Vermont. The hosts remember our preferences, the rooms just keep getting better, and the breakfasts are legendary.",
    date: '2024-06-18',
    source: 'tripadvisor',
  },
];

export function getFeaturedTestimonials(count = 3): Testimonial[] {
  return testimonials.slice(0, count);
}