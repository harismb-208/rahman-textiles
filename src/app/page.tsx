import React from "react";
import { Header } from "@/components/header/Header";
import { HeroSlider } from "@/components/home/HeroSlider";
import { MainCollections } from "@/components/home/MainCollections";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { VideoGallery } from "@/components/home/VideoGallery";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { AboutSection } from "@/components/home/AboutSection";
import { RetailWholesale } from "@/components/home/RetailWholesale";
import { ContactSection } from "@/components/home/ContactSection";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { EnquiryTab } from "@/components/layout/EnquiryTab";
import { BackToTop } from "@/components/layout/BackToTop";
import { ScrollProgress } from "@/components/layout/ScrollProgress";

export default function HomePage() {
  return (
    <div className="flex-1 flex flex-col relative w-full overflow-x-hidden">
      {/* Champagne-Gold Scroll Progress Bar at the top */}
      <ScrollProgress />

      {/* Top Header & Navigation */}
      <Header />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">
        {/* Hero Slider with Smooth Entrance & Parallax */}
        <HeroSlider />

        {/* Collections: Sarees Carousel Showcase with Sequential Image Reveal */}
        <MainCollections />

        {/* 4-Column Category Grid with Sequential Cards Zoom */}
        <CategoryGrid />

        {/* Video Showcase Section with Smooth Cards Reveal */}
        <VideoGallery />

        {/* Why Choose Rahman Textiles with Icon Animation */}
        <WhyChooseUs />

        {/* About Rahman Textiles: Image Reveals from Left, Text from Right */}
        <AboutSection />

        {/* Dedicated Retail & Wholesale Section with Wholesale Enquiry Form */}
        <RetailWholesale />

        {/* Contact, Store Location & Quick Enquiry Form */}
        <ContactSection />
      </main>

      {/* Dark Footer with Gold Accents */}
      <Footer />

      {/* Floating Utilities */}
      <FloatingWhatsApp />
      <EnquiryTab />
      <BackToTop />
    </div>
  );
}
