"use client";

import React from "react";
import { Sparkles, Layers, Box, HeartHandshake, Store } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChooseUs() {
  const { lang, t } = useLanguage();

  const features = [
    {
      icon: Sparkles,
      title: "Wide Range of Collections",
      titleTa: "பரந்த அளவிலான ஆடைகள்",
      desc: "Sarees, fabrics, festive attire, and readymade family garments under one roof.",
      descTa: "புடவைகள், துணிகள் மற்றும் குடும்ப ஆடைகளின் பிரம்மாண்ட சங்கமம்.",
    },
    {
      icon: Layers,
      title: "Premium Quality Products",
      titleTa: "உயர்தர தயாரிப்புகள்",
      desc: "Carefully curated fabrics with genuine color-fastness, durability, and texture.",
      descTa: "நீண்ட காலம் உழைக்கும் நம்பகமான மற்றும் நேர்த்தியான துணி தரம்.",
    },
    {
      icon: Box,
      title: "Retail & Wholesale",
      titleTa: "சில்லறை மற்றும் மொத்த விற்பனை",
      desc: "Single piece purchases for families and bulk metre pricing for retailers.",
      descTa: "குடும்பங்களுக்கு சில்லறையாகவும், கடைகளுக்கு மொத்தமாகவும் ஒரே விலையில்.",
    },
    {
      icon: HeartHandshake,
      title: "Customer-Focused Service",
      titleTa: "வாடிக்கையாளர் முதன்மை சேவை",
      desc: "Polite, helpful sales staff assisting your textile and color matching needs.",
      descTa: "அன்பான உபசரிப்பு மற்றும் உங்களுக்கு விருப்பமான ஆடை தேர்வு உதவி.",
    },
    {
      icon: Store,
      title: "Comfortable Shopping Experience",
      titleTa: "மகிழ்ச்சியான ஷாப்பிங் அனுபவம்",
      desc: "Spacious showroom in Kallakurichi with well-organized collection counters.",
      descTa: "விசாலமான மற்றும் அமைதியான ஷோரூம் ஷாப்பிங் சூழல்.",
    },
  ];

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          title={t.whyChooseTitle}
        />

        {/* 5 Feature Columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 lg:gap-6 text-center">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-4 rounded-xl bg-brand-creamWarm/50 border border-brand-gold/25 hover:border-brand-gold transition-all duration-300 hover:shadow-md flex flex-col items-center justify-between"
              >
                <div className="w-12 h-12 rounded-full bg-brand-gold/15 text-brand-nav flex items-center justify-center mb-3">
                  <Icon className="w-6 h-6 stroke-[1.5]" />
                </div>
                <h4 className="text-xs sm:text-sm font-serif font-bold text-brand-text mb-1">
                  {lang === "ta" ? item.titleTa : item.title}
                </h4>
                <p className="text-[11px] text-gray-500 leading-tight">
                  {lang === "ta" ? item.descTa : item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
