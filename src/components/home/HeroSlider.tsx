"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { HERO_SLIDES } from "@/config/business";
import { useLanguage } from "@/context/LanguageContext";

export function HeroSlider() {
  const { lang } = useLanguage();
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
    <div className="relative w-full h-[360px] sm:h-[440px] md:h-[500px] lg:h-[560px] bg-brand-dark overflow-hidden select-none">
      
      {/* Background Slides */}
      {HERO_SLIDES.map((item, index) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <Image
            src={item.image}
            alt="Rahman Textiles Hero Showcase"
            fill
            priority={index === 0}
            className="object-cover object-center"
          />
          {/* Subtle dark gradient overlay to ensure text contrast while retaining rich imagery */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent" />
        </div>
      ))}

      {/* Hero Content Overlay */}
      <div className="relative z-20 max-w-7xl mx-auto h-full flex items-center px-6 sm:px-10 lg:px-16">
        <div className="max-w-xl text-white">
          
          {/* Subtitle / Script style */}
          <p className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-brand-goldLight mb-2 tracking-wide drop-shadow">
            {lang === "ta" ? slide.subtitleTa : slide.subtitle}
          </p>

          {/* Main Title */}
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-serif font-bold leading-tight mb-3 text-white drop-shadow-md">
            {lang === "ta" ? slide.titleTa : slide.title}
          </h1>

          {/* Category line */}
          <p className="text-xs sm:text-sm font-semibold tracking-widest text-brand-goldLight uppercase mb-6 drop-shadow">
            {lang === "ta" ? slide.categoryLineTa : slide.categoryLine}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#sarees-section"
              className="btn-gold inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold shadow-lg transition-transform active:scale-95"
            >
              <span>{lang === "ta" ? slide.ctaPrimaryTa : slide.ctaPrimary}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#retail-wholesale"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white border border-white/60 hover:bg-white/15 transition-all"
            >
              <span>{lang === "ta" ? slide.ctaSecondaryTa : slide.ctaSecondary}</span>
            </a>
          </div>

        </div>
      </div>

      {/* Left Slider Arrow */}
      <button
        onClick={prevSlide}
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-[#A90020] text-white flex items-center justify-center transition-all border border-white/30 backdrop-blur-sm"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Right Slider Arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-[#A90020] text-white flex items-center justify-center transition-all border border-white/30 backdrop-blur-sm"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slide Indicators / Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`transition-all rounded-full ${
              idx === currentSlide
                ? "w-6 h-2 bg-brand-gold"
                : "w-2 h-2 bg-white/50 hover:bg-white"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

    </div>
  );
}
