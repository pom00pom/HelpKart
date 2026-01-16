
export type ServiceCategory = 'Plumbing' | 'Electrical' | 'Cleaning' | 'Cooking' | 'Gardening' | 'Tutoring' | 'Other';

export interface Location {
  lat: number;
  lng: number;
  address?: string;
}

export interface ServiceProvider {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  rating: number;
  reviewCount: number;
  karma: number; // Community points
  distance: number; // in km
  phone: string;
  email: string;
  location: Location;
  imageUrl: string;
  isVerified: boolean;
  heroLevel: 'Bronze' | 'Silver' | 'Gold';
}

export interface UserProfile {
  name: string;
  role: 'seeker' | 'provider';
  location?: Location;
  favorites: string[]; // Array of provider IDs
}

export interface Language {
  code: string;
  name: string;
  nativeName: string;
}
