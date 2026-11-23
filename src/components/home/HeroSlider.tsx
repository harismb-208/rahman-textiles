"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { HERO_SLIDES } from "@/config/business";

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const slide = HERO_SLIDES[currentSlide];

  return (
    <div className="relative w-full h-[400px] sm:h-[460px] md:h-[520px] lg:h-[580px] bg-brand-dark overflow-hidden select-none">
      
      {/* Background Slides with Clean, High-Resolution Photography */}
      {HERO_SLIDES.map((item, index) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <Image
            src={item.image}
            alt="Rahman Textiles Silk Saree Showcase"
            fill
            priority={index === 0}
            className="object-cover object-right md:object-center"
          />
          {/* Subtle balanced gradient overlay for maximum readability and rich warmth */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>
      ))}

      {/* Hero Content Overlay */}
      <div className="relative z-20 max-w-7xl mx-auto h-full flex items-center px-6 sm:px-10 lg:px-16">
        <div className="max-w-xl text-white">
          
          {/* Subtitle / Script style */}
          <p className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-brand-goldLight mb-2 tracking-wide drop-shadow">
            {slide.subtitle}
          </p>

          {/* Main Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold leading-tight mb-3 text-white drop-shadow-md">
            {slide.title}
          </h1>

          {/* Category line */}
          <p className="text-xs sm:text-sm font-semibold tracking-widest text-brand-gold uppercase mb-7 drop-shadow">
            {slide.categoryLine}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#sarees-section"
              className="btn-gold inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold shadow-lg transition-transform active:scale-95"
            >
              <span>{slide.ctaPrimary}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#retail-wholesale"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white border border-white/50 hover:bg-white/15 transition-all"
            >
              <span>{slide.ctaSecondary}</span>
            </a>
          </div>

        </div>
      </div>

      {/* Left Slider Arrow */}
      <button
        onClick={prevSlide}
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-brand-burgundy text-white flex items-center justify-center transition-all border border-brand-gold/40 backdrop-blur-sm"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5 text-brand-goldLight" />
      </button>

      {/* Right Slider Arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-brand-burgundy text-white flex items-center justify-center transition-all border border-brand-gold/40 backdrop-blur-sm"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5 text-brand-goldLight" />
      </button>

      {/* Slide Indicators / Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`transition-all duration-300 rounded-full ${
              idx === currentSlide
                ? "w-7 h-2 bg-brand-gold"
                : "w-2 h-2 bg-white/50 hover:bg-white"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

    </div>
  );
}
