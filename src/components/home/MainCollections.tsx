"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SAREE_CAROUSEL_ITEMS, BUSINESS_CONFIG } from "@/config/business";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function MainCollections() {
  const [startIndex, setStartIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (leftCardRef.current) {
        gsap.fromTo(
          leftCardRef.current,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.85,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }

      const cards = cardsContainerRef.current?.children;
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 30, scale: 0.94 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: cardsContainerRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const nextSarees = () => {
    setStartIndex((prev) => (prev + 1) % SAREE_CAROUSEL_ITEMS.length);
  };

  const prevSarees = () => {
    setStartIndex(
      (prev) => (prev - 1 + SAREE_CAROUSEL_ITEMS.length) % SAREE_CAROUSEL_ITEMS.length
    );
  };

  const visibleItems = [
    SAREE_CAROUSEL_ITEMS[startIndex % SAREE_CAROUSEL_ITEMS.length],
    SAREE_CAROUSEL_ITEMS[(startIndex + 1) % SAREE_CAROUSEL_ITEMS.length],
    SAREE_CAROUSEL_ITEMS[(startIndex + 2) % SAREE_CAROUSEL_ITEMS.length],
  ];

  return (
    <section ref={sectionRef} id="sarees-section" className="py-12 md:py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with champagne gold filigree */}
        <SectionHeading
          tag="OUR COLLECTIONS"
          title="Explore Our Collections"
          subtitle="Handpicked weaves, festive attire, and bespoke fabrics available for retail and wholesale."
        />

        {/* Sarees Collection Split Card Box */}
        <div className="relative bg-brand-ivory rounded-xl p-5 sm:p-7 lg:p-9 border border-brand-gold/35 shadow-sm">
          
          {/* Outer navigation arrows */}
          <button
            onClick={prevSarees}
            className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white shadow-md border border-brand-gold/50 text-brand-burgundy flex items-center justify-center hover:bg-brand-burgundy hover:text-white transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none"
            aria-label="Previous sarees"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={nextSarees}
            className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white shadow-md border border-brand-gold/50 text-brand-burgundy flex items-center justify-center hover:bg-brand-burgundy hover:text-white transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none"
            aria-label="Next sarees"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            
            {/* Left Side: Saree editorial details */}
            <div ref={leftCardRef} className="lg:col-span-4 pr-0 lg:pr-4 flex flex-col justify-center text-left">
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-brand-burgundy mb-3">
                Sarees Collection
              </h3>
              <p className="text-xs sm:text-sm text-brand-text leading-relaxed mb-4">
                Discover a wide range of premium sarees, including Kanchipuram silk, cotton, party wear and bridal sarees for every celebratory occasion.
              </p>
              <p className="text-xs text-brand-textMuted leading-relaxed mb-6">
                Available in single pieces for family celebrations and bulk quantities for retailers and boutique owners.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#quick-enquiry"
                  className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded text-xs sm:text-sm font-semibold tracking-wide shadow transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  <span>Enquire Sarees</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={`https://wa.me/${BUSINESS_CONFIG.whatsapp}?text=Hello%20Rahman%20Textiles,%20I%20am%20enquiring%20about%20your%20Saree%20Collection`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded text-xs font-semibold text-brand-burgundy border border-brand-burgundy/40 hover:bg-brand-burgundy/5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Side: 3 Portrait Cards with Champagne Gold Borders */}
            <div ref={cardsContainerRef} className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {visibleItems.map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className="group relative rounded-lg overflow-hidden gold-card-border bg-white flex flex-col transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl"
                >
                  {/* Portrait Image container */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-brand-beige/40">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    {/* Badge */}
                    <div className="absolute top-2.5 left-2.5 bg-brand-burgundy/90 text-white text-[10px] font-semibold px-2.5 py-0.5 rounded shadow">
                      {item.badge}
                    </div>
                  </div>

                  {/* Caption & Action */}
                  <div className="p-3.5 text-center bg-white flex-1 flex flex-col justify-between border-t border-brand-beige/50">
                    <h4 className="text-xs sm:text-sm font-serif font-bold text-brand-text group-hover:text-brand-burgundy transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-brand-textMuted mt-1 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="mt-2.5 pt-2 border-t border-gray-100">
                      <a
                        href={`https://wa.me/${BUSINESS_CONFIG.whatsapp}?text=Hello%20Rahman%20Textiles,%20I%20am%20interested%20in%20${encodeURIComponent(item.title)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-burgundy hover:text-brand-gold transition-colors"
                      >
                        <span>Enquire on WhatsApp</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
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
