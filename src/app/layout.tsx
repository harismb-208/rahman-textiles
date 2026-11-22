import type { Metadata } from "next";
import { Playfair_Display, Inter, Noto_Sans_Tamil } from "next/font/google";
import "./globals.css";
import { BUSINESS_CONFIG } from "@/config/business";
import { LanguageProvider } from "@/context/LanguageContext";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  variable: "--font-noto-tamil",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rahmantextiles.in"),
  title: "Rahman Textiles | Premier Saree & Textile Showroom in Kallakurichi",
  description:
    "Rahman Textiles is Kallakurichi's leading textile and saree destination. Discover authentic Kanchipuram silk sarees, wedding bridal collections, women's & men's wear, and premium fabrics sold by the metre. Retail & Wholesale.",
  keywords: [
    "Saree shop in Kallakurichi",
    "Textile shop in Kallakurichi",
    "Fabric shop in Kallakurichi",
    "Wholesale textile shop in Kallakurichi",
    "Sarees and fabrics in Kallakurichi",
    "Wedding sarees Kallakurichi",
    "Rahman Textiles Kallakurichi",
  ],
  authors: [{ name: "Rahman Textiles" }],
  creator: "Rahman Textiles",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://rahmantextiles.in",
    siteName: "Rahman Textiles",
    title: "Rahman Textiles | Your Clothing Destination - Kallakurichi",
    description:
      "Explore exquisite traditional silk sarees, wedding attire, fabrics by the metre, and readymade family collections in Kallakurichi.",
    images: [
      {
        url: "/images/banners/hero-01.jpg",
        width: 1200,
        height: 630,
        alt: "Rahman Textiles Kallakurichi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahman Textiles | Kallakurichi",
    description:
      "Premier Saree, Fabric, and Family Textile Showroom in Kallakurichi, Tamil Nadu.",
    images: ["/images/banners/hero-01.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: BUSINESS_CONFIG.name,
    image: "https://rahmantextiles.in/images/logo/rahman-logo.png",
    "@id": "https://rahmantextiles.in/#store",
    url: "https://rahmantextiles.in",
    telephone: BUSINESS_CONFIG.phoneDisplay,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_CONFIG.address.line1,
      addressLocality: BUSINESS_CONFIG.address.city,
      addressRegion: "Tamil Nadu",
      postalCode: BUSINESS_CONFIG.address.pincode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 11.737194,
      longitude: 78.948281,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:30",
        closes: "21:30",
      },
    ],
    sameAs: [
      BUSINESS_CONFIG.socialLinks.facebook,
      BUSINESS_CONFIG.socialLinks.instagram,
      BUSINESS_CONFIG.socialLinks.youtube,
      BUSINESS_CONFIG.socialLinks.twitter,
    ],
  };

  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${notoTamil.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col bg-white">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
