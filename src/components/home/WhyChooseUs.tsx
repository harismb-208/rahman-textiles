"use client";

import React from "react";
import { Sparkles, Layers, Box, HeartHandshake, Store } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChooseUs() {
  const features = [
    {
      icon: Sparkles,
      title: "Wide Range of Collections",
      desc: "Sarees, fabrics, wedding attire, and readymade family garments under one roof.",
    },
    {
      icon: Layers,
      title: "Premium Quality Products",
      desc: "Carefully curated fabrics with genuine color-fastness, durability, and texture.",
    },
    {
      icon: Box,
      title: "Retail & Wholesale",
      desc: "Individual purchases for families and bulk wholesale metre pricing for retailers.",
    },
    {
      icon: HeartHandshake,
      title: "Customer-Focused Service",
      desc: "Helpful sales staff assisting your textile selection and color matching needs.",
    },
    {
      icon: Store,
      title: "Comfortable Shopping Experience",
      desc: "Spacious showroom in Kallakurichi with well-organized, welcoming counters.",
    },
  ];

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          title="Why Choose Rahman Textiles"
        />

        {/* 5 Feature Columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 lg:gap-6 text-center">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-4 rounded-xl bg-brand-ivory border border-brand-gold/30 hover:border-brand-gold transition-all duration-300 hover:shadow-md flex flex-col items-center justify-between"
              >
                <div className="w-12 h-12 rounded-full bg-brand-gold/15 text-brand-burgundy flex items-center justify-center mb-3">
                  <Icon className="w-6 h-6 stroke-[1.5]" />
                </div>
                <h4 className="text-xs sm:text-sm font-serif font-bold text-brand-text mb-1.5">
                  {item.title}
                </h4>
                <p className="text-[11px] text-brand-textMuted leading-normal">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
