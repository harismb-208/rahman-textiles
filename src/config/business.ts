import { BusinessConfig, CollectionItem, VideoItem, TestimonialItem } from "@/types";

export const BUSINESS_CONFIG: BusinessConfig = {
  name: "Rahman Textiles",
  tagline: "Your Clothing Destination",
  phone: "+919876543210",
  phoneDisplay: "+91 98765 43210",
  whatsapp: "919876543210",
  whatsappDisplay: "+91 98765 43210",
  email: "info@rahmantextiles.in",
  address: {
    line1: "Rahman Textiles, Main Road",
    city: "Kallakurichi",
    district: "Kallakurichi District",
    state: "Tamil Nadu",
    pincode: "606202",
    country: "India",
    googleMapsUrl: "https://maps.google.com/?q=Rahman+Textiles+Kallakurichi",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31248.87870535384!2d78.948281!3d11.737194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bab071fb2c5029d%3A0xe7a507a627f12c6a!2sKallakurichi%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  },
  openingHours: {
    days: "Mon - Sun",
    timing: "09:30 am - 09:30 pm",
  },
  socialLinks: {
    facebook: "https://facebook.com/rahmantextiles",
    instagram: "https://instagram.com/rahmantextiles",
    youtube: "https://youtube.com/@rahmantextiles",
    twitter: "https://x.com/rahmantextiles",
  },
  description: "Rahman Textiles is a premier textile showroom in Kallakurichi, Tamil Nadu, offering an extensive selection of traditional silk sarees, women's & men's wear, wedding attire, kids' wear, and quality fabrics sold by the metre for both retail and wholesale buyers.",
  badges: [
    { title: "Wide Range of Collections", icon: "sparkles" },
    { title: "Premium Quality Products", icon: "layers" },
    { title: "Retail & Wholesale", icon: "box" },
    { title: "Customer-Focused Service", icon: "heart" },
    { title: "Comfortable Shopping Experience", icon: "store" },
  ],
};

export const HERO_SLIDES = [
  {
    id: "hero-1",
    subtitle: "Timeless Elegance",
    title: "Discover the Beauty of Traditional Textiles",
    categoryLine: "SAREES  |  FABRICS  |  READY-MADE CLOTHING",
    image: "/images/banners/hero-01.jpg",
    ctaPrimary: "Explore Collections",
    ctaSecondary: "Retail & Wholesale",
  },
  {
    id: "hero-2",
    subtitle: "Grand Wedding & Silk Collections",
    title: "Exquisite Weaves for Every Special Celebration",
    categoryLine: "BRIDAL  |  KANCHIPURAM SILK  |  FESTIVE WEAR",
    image: "/images/banners/hero-02.jpg",
    ctaPrimary: "View Collections",
    ctaSecondary: "Wholesale Enquiry",
  },
];

export const SAREE_CAROUSEL_ITEMS: CollectionItem[] = [
  {
    id: "saree-01",
    title: "Kanchipuram Silk Saree",
    description: "Rich magenta silk with authentic zari borders and temple motifs.",
    image: "/images/sarees/saree-01.jpg",
    category: "sarees",
    badge: "Traditional Silk",
  },
  {
    id: "saree-02",
    title: "Bridal Silk Saree",
    description: "Vibrant pink festive saree designed with intricate golden floral motifs.",
    image: "/images/sarees/saree-02.jpg",
    category: "sarees",
    badge: "Wedding Special",
  },
  {
    id: "saree-03",
    title: "Royal Silk & Party Wear",
    description: "Regal peacock blue silk saree with shimmering golden pallu.",
    image: "/images/sarees/saree-03.jpg",
    category: "sarees",
    badge: "Party Wear",
  },
];

export const CATEGORY_GRID_ITEMS = [
  {
    id: "womens",
    title: "Women's Collections",
    subtitle: "Ethnic wear for every occasion",
    description: "Explore salwar suits, kurtis, lehengas, and contemporary ethnic ensembles.",
    image: "/images/womens/womens-01.jpg",
    cta: "Shop Now",
    link: "#collections",
  },
  {
    id: "mens",
    title: "Men's Collections",
    subtitle: "Stylish & traditional wear",
    description: "Discover dhotis, wedding kurtas, formal shirts, and matching fabric sets.",
    image: "/images/mens/mens-01.jpg",
    cta: "Shop Now",
    link: "#collections",
  },
  {
    id: "kids",
    title: "Kids' Collections",
    subtitle: "Trendy & comfortable",
    description: "Colorful festive attire, pattu pavadai, sherwanis, and daily comfort wear.",
    image: "/images/kids/kids-01.jpg",
    cta: "Shop Now",
    link: "#collections",
  },
  {
    id: "fabrics",
    title: "Fabrics & Dress Materials",
    subtitle: "Premium fabrics by the metre",
    description: "Wide variety of silk, cotton, linen, brocade, and lining materials for tailoring.",
    image: "/images/fabrics/fabrics-01.jpg",
    cta: "Shop Now",
    link: "#fabrics-section",
  },
];

export const VIDEO_ITEMS: VideoItem[] = [
  {
    id: "vid-1",
    title: "Silk Saree Collection",
    category: "Sarees",
    thumbnail: "/images/videos/video-01.jpg",
  },
  {
    id: "vid-2",
    title: "Fabric Showcase",
    category: "Fabrics by Metre",
    thumbnail: "/images/videos/video-02.jpg",
  },
  {
    id: "vid-3",
    title: "Wedding Collection",
    category: "Bridal Wear",
    thumbnail: "/images/videos/video-03.jpg",
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "test-1",
    name: "Happy Customer",
    role: "Regular Shopper",
    content: "Excellent collection and very good quality. The staff is polite and helpful. Highly recommended!",
    rating: 5,
    avatar: "/images/testimonials/customer-01.jpg",
    location: "Kallakurichi",
  },
  {
    id: "test-2",
    name: "Wholesale Partner",
    role: "Retail Shop Owner",
    content: "We source our wholesale fabrics and sarees from Rahman Textiles. Honest pricing and consistent fabric quality every single time.",
    rating: 5,
    avatar: "/images/testimonials/customer-01.jpg",
    location: "Villupuram",
  },
];
