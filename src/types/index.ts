export type Language = 'en' | 'ta';

export interface BusinessConfig {
  name: string;
  tagline: string;
  taglineTa: string;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  whatsappDisplay: string;
  email: string;
  address: {
    line1: string;
    city: string;
    district: string;
    state: string;
    pincode: string;
    country: string;
    googleMapsUrl: string;
    googleMapsEmbedUrl: string;
  };
  openingHours: {
    days: string;
    timing: string;
    daysTa: string;
    timingTa: string;
  };
  socialLinks: {
    facebook: string;
    instagram: string;
    youtube: string;
    twitter: string;
  };
  description: {
    en: string;
    ta: string;
  };
  badges: Array<{
    title: string;
    titleTa: string;
    icon: string;
  }>;
}

export interface CollectionItem {
  id: string;
  title: string;
  titleTa: string;
  description: string;
  descriptionTa: string;
  image: string;
  category: string;
  badge?: string;
  badgeTa?: string;
}

export interface VideoItem {
  id: string;
  title: string;
  titleTa: string;
  category: string;
  thumbnail: string;
  youtubeId?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  roleTa: string;
  content: string;
  contentTa: string;
  rating: number;
  avatar: string;
  location: string;
}
