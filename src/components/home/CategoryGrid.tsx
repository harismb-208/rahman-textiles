"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CATEGORY_GRID_ITEMS } from "@/config/business";
import { useLanguage } from "@/context/LanguageContext";

export function CategoryGrid() {
  const { lang } = useLanguage();

  return (
    <section id="category-grid" className="pb-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORY_GRID_ITEMS.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col rounded-lg overflow-hidden gold-card-border bg-white transition-all duration-300 hover:-translate-y-1"
            >
              {/* Product Photograph */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                <Image
                  src={item.image}
                  alt={lang === "ta" ? item.titleTa : item.title}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Details & CTA */}
              <div className="p-4 flex-1 flex flex-col justify-between text-left bg-white">
                <div>
                  <h3 className="text-base font-serif font-bold text-brand-text group-hover:text-brand-nav transition-colors">
                    {lang === "ta" ? item.titleTa : item.title}
                  </h3>
                  <p className="mt-1 text-xs text-gray-500 line-clamp-2">
                    {lang === "ta" ? item.subtitleTa : item.subtitle}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <a
                    href="#quick-enquiry"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-nav group-hover:text-[#8E001A] transition-colors"
                  >
                    <span>{lang === "ta" ? item.ctaTa : item.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
