import { BusinessConfig, CollectionItem, LookbookItem } from "@/types";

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
    instagram: "https://www.instagram.com/rahmantextiles_kallakurichi/",
    youtube: "https://youtube.com/@rahmantextiles",
    twitter: "https://x.com/rahmantextiles",
  },
  description:
    "Rahman Textiles is a premier textile showroom in Kallakurichi, Tamil Nadu, offering an extensive selection of traditional silk sarees, women's & men's wear, wedding attire, kids' wear, and quality fabrics sold by the metre for both retail and wholesale buyers.",
  badges: [
    {
      title: "A Variety of Collections",
      desc: "Sarees, fabrics, wedding attire, and readymade family garments under one roof.",
      icon: "layers",
    },
    {
      title: "Retail & Wholesale",
      desc: "Single-piece purchases for families and bulk wholesale metre pricing for businesses.",
      icon: "box",
    },
    {
      title: "Textiles for Every Occasion",
      desc: "Curated selections for festivals, weddings, casual wear, and custom tailoring.",
      icon: "sparkles",
    },
    {
      title: "Visit Us in Kallakurichi",
      desc: "Convenient showroom located in the town centre with attentive in-person assistance.",
      icon: "store",
    },
  ],
};

export const HERO_SLIDES = [
  {
    id: "hero-1",
    subtitle: "Rahman Textiles · Kallakurichi",
    title: "Tradition Woven Into Every Choice",
    description:
      "Explore sarees, fabrics and clothing for every occasion. Discover a wide selection for retail and wholesale at Rahman Textiles, Kallakurichi.",
    categoryLine: "SAREES  ·  FABRICS  ·  READY-MADE CLOTHING",
    image: "/images/banners/hero-01.jpg",
    ctaPrimary: "Explore Collections",
    ctaSecondary: "Retail & Wholesale",
  },
  {
    id: "hero-2",
    subtitle: "Wedding & Festive Specials",
    title: "Exquisite Weaves for Life's Celebrations",
    description:
      "From traditional bridal silks to everyday dress materials, crafted with authentic elegance for families and wholesale buyers.",
    categoryLine: "BRIDAL WEAR  ·  KANCHIPURAM SILK  ·  DRESS MATERIALS",
    image: "/images/banners/hero-02.jpg",
    ctaPrimary: "View Collections",
    ctaSecondary: "Wholesale Enquiry",
  },
];

export const SAREE_CAROUSEL_ITEMS: CollectionItem[] = [
  {
    id: "saree-01",
    title: "Kanchipuram Silk Saree",
    description: "Rich magenta silk with authentic zari borders and traditional temple motifs.",
    image: "/images/sarees/saree-01.jpg",
    category: "Sarees",
    badge: "Traditional Silk",
  },
  {
    id: "saree-02",
    title: "Bridal Silk Saree",
    description: "Vibrant pink festive saree designed with intricate golden floral motifs.",
    image: "/images/sarees/saree-02.jpg",
    category: "Sarees",
    badge: "Wedding Special",
  },
  {
    id: "saree-03",
    title: "Royal Silk & Party Wear",
    description: "Regal peacock blue silk saree with shimmering golden pallu.",
    image: "/images/sarees/saree-03.jpg",
    category: "Sarees",
    badge: "Party Wear",
  },
];

export const CATEGORY_GRID_ITEMS = [
  {
    id: "womens",
    title: "Women's Collections",
    subtitle: "Ethnic wear for every occasion",
    description: "Salwar suits, kurtis, lehengas, and contemporary ethnic ensembles.",
    image: "/images/womens/womens-01.jpg",
    cta: "Enquire Collection",
    categoryKey: "Women's Clothing",
  },
  {
    id: "mens",
    title: "Men's Collections",
    subtitle: "Stylish & traditional wear",
    description: "Dhotis, wedding kurtas, formal shirts, and matching fabric sets.",
    image: "/images/mens/mens-01.jpg",
    cta: "Enquire Collection",
    categoryKey: "Men's Clothing",
  },
  {
    id: "kids",
    title: "Kids' Collections",
    subtitle: "Festive & comfortable",
    description: "Festive attire, pattu pavadai, sherwanis, and daily comfort wear.",
    image: "/images/kids/kids-01.jpg",
    cta: "Enquire Collection",
    categoryKey: "Kids' Clothing",
  },
  {
    id: "fabrics",
    title: "Fabrics & Dress Materials",
    subtitle: "Premium fabrics by the metre",
    description: "Silk, cotton, linen, brocade, and lining materials sold by the metre for tailoring.",
    image: "/images/fabrics/fabrics-01.jpg",
    cta: "Enquire Fabrics",
    categoryKey: "Fabrics & Dress Materials",
  },
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: "reel-1",
    title: "Premium Look Sarees Collection",
    category: "Sarees from ₹449",
    description: "Trending collection of affordable & wholesale price sarees at Rahman Textiles, Kallakurichi.",
    reelUrl: "https://www.instagram.com/reel/DgRpd8KzLY3/",
    embedUrl: "https://www.instagram.com/reel/DgRpd8KzLY3/embed/",
    shortcode: "DgRpd8KzLY3",
  },
  {
    id: "reel-2",
    title: "Fancy & Full Work Sarees",
    category: "Showroom Collection",
    description: "Exclusive fancy sarees and bridal collection showcased in our Kallakurichi showroom.",
    reelUrl: "https://www.instagram.com/reel/DeWvdqbpeik/",
    embedUrl: "https://www.instagram.com/reel/DeWvdqbpeik/embed/",
    shortcode: "DeWvdqbpeik",
  },
  {
    id: "reel-3",
    title: "Showroom Experience & Service",
    category: "Showroom Highlights",
    description: "A glimpse of customer shopping experience and extensive fabric varieties at Rahman Textiles.",
    reelUrl: "https://www.instagram.com/reel/DeO1Z1uJXvg/",
    embedUrl: "https://www.instagram.com/reel/DeO1Z1uJXvg/embed/",
    shortcode: "DeO1Z1uJXvg",
  },
];
