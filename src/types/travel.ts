export type ActiveSection = 'home' | 'experts' | 'adventures' | 'blogs';

export interface TripItineraryDay {
  day: number;
  title: string;
  summary: string;
}

export interface ClubTrip {
  id: string;
  title: string;
  subtitle: string;
  region: 'India & Himalayas' | 'Europe' | 'East Asia';
  destination: string;
  dates: string;
  durationDays: number;
  groupSizeMax: number;
  spotsLeft: number;
  priceInr: number;
  hostId: string;
  hostName: string;
  hostHandle: string;
  hostRole: string;
  imageUrl?: string;
  plateTheme?: 'ladakh' | 'amalfi' | 'kyoto' | 'spiti';
  highlights: string[];
  inclusions: string[];
  visaNote: string;
  itinerary: TripItineraryDay[];
}

export type CreatorNiche =
  | 'All Influencers'
  | 'Travel & Photography'
  | 'Food & Culture'
  | 'Design & Architecture'
  | 'Adventure & Outdoors';

export interface TripHost {
  id: string;
  name: string;
  handle: string;
  role: string;
  discipline: Exclude<CreatorNiche, 'All Influencers'>;
  verified: boolean;
  verifiedLabel: string;
  followersLabel: string;
  baseCity: string;
  tripsLed: number;
  rating: number;
  initials: string;
  accentHex: string;
  bio: string;
  workshopTitle: string;
  workshopSummary: string;
  pastDestinations: string[];
  upcomingTripId?: string;
  guestQuote: {
    text: string;
    author: string;
    batch: string;
  };
}

export type BlogCategory =
  | 'All Stories'
  | 'Host Dispatches'
  | 'Traveler Stories'
  | 'Route & Visa Guides'
  | 'Adventure Playbooks';

export interface BlogArticle {
  id: string;
  title: string;
  excerpt: string;
  category: Exclude<BlogCategory, 'All Stories'>;
  authorName: string;
  authorRole: string;
  authorHostId?: string;
  publishedDate: string;
  readTime: string;
  destination: string;
  imageUrl?: string;
  relatedTripId?: string;
  relatedAdventureId?: string;
  paragraphs: string[];
  takeaways: string[];
}

export type AdventureCategory =
  | 'All Adventures'
  | 'Extreme & Aerial'
  | 'Water Sports'
  | 'Land & Safaris'
  | 'Camping & Stays'
  | 'Wellness & Culture';

export interface AdventurePackage {
  id: string;
  name: string;
  detail: string;
  priceInr: number;
  duration: string;
}

export interface AdventureAddon {
  id: string;
  label: string;
  priceInr: number;
}

export interface AdventureActivity {
  id: string;
  title: string;
  location: string;
  state: string;
  category: Exclude<AdventureCategory, 'All Adventures'>;
  duration: string;
  difficulty: 'Beginner Friendly' | 'Moderate' | 'High Adrenaline';
  rating: number;
  reviewCount: number;
  basePriceInr: number;
  operatorName: string;
  coordinates: string;
  elevationOrStretch: string;
  minAge: number;
  weightRange: string;
  imageUrl?: string;
  plateKind: 'rafting' | 'bungee' | 'paragliding' | 'swing' | 'kayak' | 'safari' | 'balloon' | 'camp' | 'scuba' | 'aarti';
  overview: string;
  safetyProtocols: string[];
  timeSlots: string[];
  packages: AdventurePackage[];
  addons: AdventureAddon[];
}

export interface BookingRecord {
  id: string;
  kind: 'club-trip' | 'bucketlist';
  title: string;
  subtitle: string;
  location: string;
  date: string;
  timeSlot?: string;
  participants: number;
  packageName?: string;
  addons?: string[];
  totalInr: number;
  travelerName: string;
  travelerEmail: string;
  travelerPhone: string;
  createdAt: string;
}

export interface BucketlistSavedItem {
  activityId: string;
  completed: boolean;
  savedAt: string;
}
