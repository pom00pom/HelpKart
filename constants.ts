
import { ServiceProvider, ServiceCategory, Language } from './types';

export const APP_NAME = "HelpKart";

export const CATEGORIES: ServiceCategory[] = [
  'Plumbing',
  'Electrical',
  'Cleaning',
  'Cooking',
  'Gardening',
  'Tutoring',
  'Other'
];

export const LANGUAGES: Language[] = [
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
  { code: 'as', name: 'Assamese', nativeName: 'অসমীয়া' },
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'zh', name: 'Chinese', nativeName: '中文' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語' },
  { code: 'ko', name: 'Korean', nativeName: '한국어' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
];

export const MOCK_PROVIDERS: ServiceProvider[] = [
  {
    id: '1',
    name: 'John Smith',
    category: 'Plumbing',
    description: 'Expert plumber with 10 years of experience. Specializing in leak repairs and installations.',
    rating: 4.8,
    reviewCount: 42,
    karma: 1250,
    heroLevel: 'Gold',
    distance: 1.2,
    phone: '+1 555-0101',
    email: 'john.p@example.com',
    location: { lat: 37.7749, lng: -122.4194 },
    imageUrl: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&q=80&w=200&h=200',
    isVerified: true
  },
  {
    id: '2',
    name: 'Sarah Chen',
    category: 'Electrical',
    description: 'Certified electrician. Happy to help with wiring, sockets, and lighting fixes.',
    rating: 4.9,
    reviewCount: 28,
    karma: 840,
    heroLevel: 'Silver',
    distance: 0.8,
    phone: '+1 555-0102',
    email: 'sarah.e@example.com',
    location: { lat: 37.7849, lng: -122.4294 },
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200',
    isVerified: true
  },
  {
    id: '3',
    name: 'Miguel Rodriguez',
    category: 'Gardening',
    description: 'Passionate gardener. I can help with lawn mowing, pruning, and planting.',
    rating: 4.5,
    reviewCount: 15,
    karma: 320,
    heroLevel: 'Bronze',
    distance: 2.5,
    phone: '+1 555-0103',
    email: 'miguel.g@example.com',
    location: { lat: 37.7649, lng: -122.4094 },
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200&h=200',
    isVerified: false
  },
  {
    id: '4',
    name: 'Elena Gilbert',
    category: 'Cleaning',
    description: 'Efficient and thorough cleaning services for homes and offices.',
    rating: 4.7,
    reviewCount: 33,
    karma: 560,
    heroLevel: 'Silver',
    distance: 3.1,
    phone: '+1 555-0104',
    email: 'elena.c@example.com',
    location: { lat: 37.7949, lng: -122.4394 },
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200',
    isVerified: true
  },
  {
    id: '5',
    name: 'David Wilson',
    category: 'Cooking',
    description: 'Former chef offering home-cooked meals and meal prep assistance.',
    rating: 4.6,
    reviewCount: 19,
    karma: 210,
    heroLevel: 'Bronze',
    distance: 1.5,
    phone: '+1 555-0105',
    email: 'david.cook@example.com',
    location: { lat: 37.7549, lng: -122.3994 },
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200',
    isVerified: false
  }
];
