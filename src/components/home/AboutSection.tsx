"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import { TESTIMONIALS_DATA } from "@/config/business";
import { useLanguage } from "@/context/LanguageContext";

export function AboutSection() {
  const { lang, t } = useLanguage();
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonial = TESTIMONIALS_DATA[activeTestimonial];

  return (
    <section id="about-us" className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          
          {/* Left Block: About Rahman Textiles (8 Cols) */}
          <div className="lg:col-span-7 bg-brand-creamWarm/40 rounded-xl p-5 sm:p-6 lg:p-8 border border-brand-gold/30 shadow-sm flex flex-col md:flex-row gap-6 items-center">
            
            {/* Real Shop Interior / Showroom Photo */}
            <div className="relative w-full md:w-5/12 aspect-[4/3] rounded-lg overflow-hidden gold-card-border shrink-0 shadow">
              <Image
                src="/images/shop/interior-01.jpg"
                alt="Rahman Textiles Kallakurichi Showroom Interior"
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div className="flex-1 text-left">
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-brand-text mb-2.5">
                {t.aboutTitle}
              </h3>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-3">
                {t.about.p1}
              </p>
              <p className="text-xs text-gray-600 leading-relaxed mb-5 hidden sm:block">
                {t.about.p2}
              </p>
              <div>
                <a
                  href="#store-locator"
                  className="btn-gold inline-flex items-center gap-2 px-5 py-2 rounded text-xs font-bold tracking-wide shadow-sm transition-transform active:scale-95"
                >
                  <span>{t.about.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Block: Testimonials (5 Cols) */}
          <div
            id="testimonials"
            className="lg:col-span-5 bg-brand-creamWarm/40 rounded-xl p-5 sm:p-6 lg:p-8 border border-brand-gold/30 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h3 className="text-lg sm:text-xl font-serif font-bold text-brand-text mb-4 text-left">
                {t.testimonialsTitle}
              </h3>

              <div className="flex items-center gap-1 text-brand-gold mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                ))}
              </div>

              <blockquote className="text-xs sm:text-sm italic text-gray-800 leading-relaxed min-h-[70px] text-left">
                &ldquo;{lang === "ta" ? testimonial.contentTa : testimonial.content}&rdquo;
              </blockquote>
            </div>

            <div className="mt-4 pt-4 border-t border-brand-gold/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-brand-gold shrink-0">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-brand-text">{testimonial.name}</p>
                  <p className="text-[11px] text-gray-500">
                    {lang === "ta" ? testimonial.roleTa : testimonial.role} • {testimonial.location}
                  </p>
                </div>
              </div>

              {/* Dots */}
              <div className="flex items-center gap-1.5">
                {TESTIMONIALS_DATA.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTestimonial(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      i === activeTestimonial ? "bg-brand-gold w-4" : "bg-gray-300 hover:bg-gray-400"
                    }`}
                    aria-label={`Testimonial slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
