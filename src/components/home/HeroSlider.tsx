"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HERO_SLIDES } from "@/config/business";

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const textContentRef = useRef<HTMLDivElement>(null);
  const bgImageRef = useRef<HTMLDivElement>(null);

  // Auto slide interval
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  // Slide content entrance animation on slide change & initial load
  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !textContentRef.current) return;

    const ctx = gsap.context(() => {
      const elements = textContentRef.current?.children;
      if (elements) {
        gsap.fromTo(
          elements,
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
          }
        );
      }
    }, textContentRef);

    return () => ctx.revert();
  }, [currentSlide]);

  // Subtle parallax effect on hero background image
  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !containerRef.current || !bgImageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(bgImageRef.current, {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const slide = HERO_SLIDES[currentSlide];

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[460px] sm:h-[500px] md:h-[540px] lg:h-[600px] bg-brand-dark overflow-hidden select-none"
    >
      
      {/* Background Slides with Subtle Parallax */}
      <div ref={bgImageRef} className="absolute inset-0 w-full h-[115%] -top-[7%]">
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
            {/* Subtle balanced gradient overlay for maximum readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent" />
          </div>
        ))}
      </div>

      {/* Hero Content Overlay */}
      <div className="relative z-20 max-w-7xl mx-auto h-full flex items-center px-6 sm:px-10 lg:px-16 pointer-events-none">
        <div ref={textContentRef} className="max-w-xl text-white pointer-events-auto">
          
          {/* Subtitle / Script style */}
          <p className="font-serif italic text-base sm:text-lg md:text-xl text-brand-goldLight mb-2 tracking-wide drop-shadow">
            {slide.subtitle}
          </p>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-serif font-bold leading-[1.15] mb-3 text-white drop-shadow-md">
            {slide.title}
          </h1>

          {/* Supporting Copy */}
          <p className="text-xs sm:text-sm text-gray-200 leading-relaxed mb-4 max-w-lg drop-shadow">
            {slide.description}
          </p>

          {/* Category line */}
          <p className="text-[11px] sm:text-xs font-semibold tracking-widest text-brand-gold uppercase mb-7 drop-shadow">
            {slide.categoryLine}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#sarees-section"
              className="btn-gold inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <span>{slide.ctaPrimary}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#retail-wholesale"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white border border-white/50 hover:bg-white/15 hover:border-white transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <span>{slide.ctaSecondary}</span>
            </a>
          </div>

        </div>
      </div>

      {/* Left Slider Arrow */}
      <button
        onClick={prevSlide}
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-brand-burgundy text-white flex items-center justify-center transition-all duration-300 hover:scale-110 border border-brand-gold/40 backdrop-blur-sm focus:outline-none"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5 text-brand-goldLight" />
      </button>

      {/* Right Slider Arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-brand-burgundy text-white flex items-center justify-center transition-all duration-300 hover:scale-110 border border-brand-gold/40 backdrop-blur-sm focus:outline-none"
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
