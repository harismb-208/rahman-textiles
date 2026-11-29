import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { BUSINESS_CONFIG } from "@/config/business";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rahman-textiles.vercel.app"),
  title: "Rahman Textiles | Tradition Woven Into Every Choice — Kallakurichi",
  description:
    "Explore sarees, fabrics and clothing for every occasion. Discover a wide selection for retail and wholesale at Rahman Textiles, Kallakurichi, Tamil Nadu.",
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
    url: "https://rahman-textiles.vercel.app",
    siteName: "Rahman Textiles",
    title: "Rahman Textiles | Tradition Woven Into Every Choice — Kallakurichi",
    description:
      "Explore sarees, fabrics and clothing for every occasion. Discover a wide selection for retail and wholesale at Rahman Textiles, Kallakurichi.",
    images: [
      {
        url: "/images/banners/hero-01.jpg",
        width: 1920,
        height: 1080,
        alt: "Rahman Textiles Kallakurichi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahman Textiles | Kallakurichi",
    description:
      "Tradition woven into every choice. Saree, fabric, and family textile showroom in Kallakurichi, Tamil Nadu.",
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
    image: "https://rahman-textiles.vercel.app/images/logo/rahman-logo.png",
    "@id": "https://rahman-textiles.vercel.app/#store",
    url: "https://rahman-textiles.vercel.app",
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
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col bg-brand-ivory text-brand-text font-sans">
        {children}
      </body>
    </html>
  );
}
