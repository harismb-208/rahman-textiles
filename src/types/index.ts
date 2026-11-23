export interface BusinessConfig {
  name: string;
  tagline: string;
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
  };
  socialLinks: {
    facebook: string;
    instagram: string;
    youtube: string;
    twitter: string;
  };
  description: string;
  badges: Array<{
    title: string;
    icon: string;
  }>;
}

export interface CollectionItem {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  badge?: string;
}

export interface VideoItem {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  youtubeId?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
  location: string;
}
