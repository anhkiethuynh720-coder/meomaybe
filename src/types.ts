export type PageRoute =
  | 'home'
  | 'tours'
  | 'services'
  | 'services/flights'
  | 'services/hotels'
  | 'services/insurance'
  | 'guides'
  | 'contact';

export type TourRegion = 'all' | 'domestic' | 'international';
export type TourStyle = 'all' | 'resort' | 'culture' | 'adventure';
export type TourDurationGroup = 'all' | 'short' | 'medium' | 'long';

export interface TourDay {
  day: string;
  title: string;
  summary: string;
}

export interface TourItem {
  id: string;
  code: string;
  title: string;
  destination: string;
  region: 'domestic' | 'international';
  style: 'resort' | 'culture' | 'adventure';
  durationDays: number;
  durationLabel: string;
  priceVnd: number;
  nextDeparture: string;
  groupSize: string;
  image?: string;
  visualTone: 'ocean' | 'mountain' | 'heritage' | 'alpine';
  excerpt: string;
  highlights: string[];
  included: string[];
  itinerary: TourDay[];
}

export interface FlightRouteOption {
  id: string;
  origin: string;
  destination: string;
  scope: 'domestic' | 'international';
  airline: string;
  flightDuration: string;
  frequency: string;
  baseEconomyVnd: number;
  premiumMultiplier: number;
  businessMultiplier: number;
  baggageNote: string;
}

export interface HotelItem {
  id: string;
  name: string;
  location: string;
  category: 'beach' | 'mountain' | 'city';
  stars: 4 | 5;
  nightlyRateVnd: number;
  roomType: string;
  image?: string;
  visualTone: 'coastal' | 'highland' | 'urban' | 'garden';
  description: string;
  perks: string[];
}

export type InsuranceZone = 'domestic' | 'asean' | 'asia' | 'global_ex_us' | 'global';
export type InsuranceTier = 'basic' | 'standard' | 'comprehensive';

export interface InsurancePlan {
  tier: InsuranceTier;
  name: string;
  subtitle: string;
  dailyBaseRateVnd: number;
  medicalLimitVnd: number;
  cancellationLimitVnd: number;
  baggageLimitVnd: number;
  delayPerSixHoursVnd: number;
  features: string[];
}

export interface GuideArticle {
  id: string;
  category: 'visa' | 'flight' | 'destination' | 'insurance';
  categoryLabel: string;
  title: string;
  subtitle: string;
  author: string;
  publishedAt: string;
  readTime: string;
  featured?: boolean;
  image?: string;
  pullQuote: string;
  paragraphs: string[];
  keyTakeaways: string[];
}

export interface ChecklistItem {
  id: string;
  group: 'documents' | 'luggage' | 'safety';
  label: string;
}

export interface ConsultationContext {
  serviceType: string;
  subjectTitle: string;
  estimatedSummary?: string;
}

export interface ConsultationSubmission {
  id: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email: string;
  serviceType: string;
  subjectTitle: string;
  departureDate: string;
  travelersCount: number;
  notes: string;
}
