// ════════════════════════════════════════════════════════════════════════════
// SHARED TYPES
// Single source of truth for all data shapes used across the app.
// ════════════════════════════════════════════════════════════════════════════

// ─── Room ────────────────────────────────────────────────────────────────────

export type BedType =
  | 'King'
  | 'Queen'
  | 'Double'
  | 'Twin'
  | 'California King'
  | 'Bunk';

export interface RoomAmenity {
  icon: string;   // lucide-react icon name, e.g. "Wifi", "Bath", "Tv"
  label: string;
}

export interface Room {
  id: string;               // URL-safe slug, e.g. "maple-suite"
  name: string;             // Display name, e.g. "The Maple Suite"
  tagline: string;          // Short one-liner shown on cards
  description: string;      // Full markdown-capable description
  pricePerNight: number;    // USD, in dollars (not cents)
  maxGuests: number;
  bedType: BedType;
  beds: number;
  baths: number;
  squareFeet?: number;
  amenities: RoomAmenity[];
  images: RoomImage[];      // First image is used as the hero/card thumbnail
  featured: boolean;        // Show on homepage featured section
  available: boolean;       // Hard toggle — set false to hide from listings
  checkInTime: string;      // e.g. "3:00 PM"
  checkOutTime: string;     // e.g. "11:00 AM"
}

export interface RoomImage {
  src: string;              // Path in /public/images/rooms/ OR full Cloudinary URL
  alt: string;
  width: number;
  height: number;
}

// ─── Booking ─────────────────────────────────────────────────────────────────

export type BookingStatus =
  | 'pending'       // created, awaiting payment
  | 'confirmed'     // payment succeeded
  | 'cancelled'     // cancelled by guest or host
  | 'completed';    // stay has ended

export interface Booking {
  id: string;
  roomId: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkIn: string;        // ISO date string "YYYY-MM-DD"
  checkOut: string;       // ISO date string "YYYY-MM-DD"
  nights: number;
  guests: number;
  totalPrice: number;     // USD in dollars
  status: BookingStatus;
  stripeSessionId?: string;
  stripePaymentIntentId?: string;
  specialRequests?: string;
  createdAt: string;      // ISO datetime
}

export interface BookingFormData {
  roomId: string;
  checkIn: Date;
  checkOut: Date;
  guests: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests?: string;
}

export interface BookingAvailability {
  roomId: string;
  bookedDates: string[];    // Array of ISO date strings "YYYY-MM-DD"
}

// ─── Gallery ──────────────────────────────────────────────────────────────────

export type GalleryCategory =
  | 'rooms'
  | 'common-areas'
  | 'dining'
  | 'exterior'
  | 'grounds'
  | 'local';

export interface GalleryImage {
  id: string;
  src: string;              // Path in /public/images/gallery/ OR full URL
  alt: string;
  caption?: string;
  category: GalleryCategory;
  width: number;
  height: number;
}

// ─── Things To Do ─────────────────────────────────────────────────────────────

export type ActivityCategory =
  | 'outdoor'
  | 'dining'
  | 'arts-culture'
  | 'shopping'
  | 'seasonal'
  | 'family';

export type ActivitySeason = 'spring' | 'summer' | 'fall' | 'winter' | 'year-round';

export interface Activity {
  id: string;
  name: string;
  description: string;
  category: ActivityCategory;
  seasons: ActivitySeason[];
  distanceMiles?: number;     // From the B&B
  distanceMinutes?: number;   // Drive time from B&B
  website?: string;
  image?: string;
  featured: boolean;
}

// ─── Testimonial ──────────────────────────────────────────────────────────────

export interface Testimonial {
  id: string;
  guestName: string;
  location?: string;         // e.g. "Boston, MA"
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  date: string;              // ISO date string
  source?: 'google' | 'tripadvisor' | 'booking.com' | 'direct';
  roomStayed?: string;       // Room ID
}

// ─── Contact / Inquiry ────────────────────────────────────────────────────────

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  preferredContact?: 'email' | 'phone';
}

// ─── API Responses ────────────────────────────────────────────────────────────

export interface ApiSuccess<T = unknown> {
  success: true;
  data: T;
}

export interface ApiError {
  success: false;
  error: string;
  code?: string;
}

export type ApiResponse<T = unknown> = ApiSuccess<T> | ApiError;

// ─── Stripe ───────────────────────────────────────────────────────────────────

export interface CheckoutSessionRequest {
  booking: BookingFormData;
  roomName: string;
  pricePerNight: number;
}

export interface CheckoutSessionResponse {
  sessionId: string;
  url: string;
}