"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SAREE_CAROUSEL_ITEMS } from "@/config/business";
import { useLanguage } from "@/context/LanguageContext";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function MainCollections() {
  const { lang, t } = useLanguage();
  const [startIndex, setStartIndex] = useState(0);

  // We have 3 saree cards shown on desktop, carousel can rotate items
  const nextSarees = () => {
    setStartIndex((prev) => (prev + 1) % SAREE_CAROUSEL_ITEMS.length);
  };

  const prevSarees = () => {
    setStartIndex(
      (prev) => (prev - 1 + SAREE_CAROUSEL_ITEMS.length) % SAREE_CAROUSEL_ITEMS.length
    );
  };

  // Re-ordered slice for carousel rotation
  const visibleItems = [
    SAREE_CAROUSEL_ITEMS[startIndex % SAREE_CAROUSEL_ITEMS.length],
    SAREE_CAROUSEL_ITEMS[(startIndex + 1) % SAREE_CAROUSEL_ITEMS.length],
    SAREE_CAROUSEL_ITEMS[(startIndex + 2) % SAREE_CAROUSEL_ITEMS.length],
  ];

  return (
    <section id="sarees-section" className="py-12 md:py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with gold filigree */}
        <SectionHeading
          tag={t.ourCollectionsTag}
          title={t.exploreOurCollections}
        />

        {/* Sarees Collection Split Card Box */}
        <div className="relative bg-brand-creamWarm/60 rounded-xl p-4 sm:p-6 lg:p-8 border border-brand-gold/30 shadow-sm">
          
          {/* Outer navigation arrows */}
          <button
            onClick={prevSarees}
            className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white shadow-md border border-brand-gold/40 text-brand-nav flex items-center justify-center hover:bg-brand-nav hover:text-white transition-all"
            aria-label="Previous sarees"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={nextSarees}
            className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white shadow-md border border-brand-gold/40 text-brand-nav flex items-center justify-center hover:bg-brand-nav hover:text-white transition-all"
            aria-label="Next sarees"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            
            {/* Left Side: Saree editorial details */}
            <div className="lg:col-span-4 pr-0 lg:pr-4 flex flex-col justify-center text-left">
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-brand-nav mb-3">
                {t.sareeSection.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-6">
                {t.sareeSection.desc}
              </p>
              <div>
                <a
                  href="#quick-enquiry"
                  className="btn-red inline-flex items-center gap-2 px-6 py-2.5 rounded text-xs sm:text-sm font-semibold tracking-wide shadow transition-transform active:scale-95"
                >
                  <span>{t.sareeSection.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Side: 3 Portrait Cards with Gold Borders */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {visibleItems.map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className="group relative rounded-lg overflow-hidden gold-card-border bg-white flex flex-col transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Portrait Image container */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-100">
                    <Image
                      src={item.image}
                      alt={lang === "ta" ? item.titleTa : item.title}
                      fill
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Badge */}
                    <div className="absolute top-2.5 left-2.5 bg-brand-nav/90 text-white text-[10px] font-semibold px-2 py-0.5 rounded shadow">
                      {lang === "ta" ? item.badgeTa : item.badge}
                    </div>
                  </div>

                  {/* Caption */}
                  <div className="p-3 text-center bg-white flex-1 flex flex-col justify-center">
                    <h4 className="text-xs sm:text-sm font-serif font-bold text-brand-text group-hover:text-brand-nav transition-colors">
                      {lang === "ta" ? item.titleTa : item.title}
                    </h4>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
