"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CATEGORY_GRID_ITEMS } from "@/config/business";

export function CategoryGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !gridRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gridRef.current?.children;
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 35, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="category-grid" className="pb-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORY_GRID_ITEMS.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col rounded-lg overflow-hidden gold-card-border bg-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl"
            >
              {/* Product Photograph with Subtle Zoom */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-beige/30">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>

              {/* Details & CTA */}
              <div className="p-4 flex-1 flex flex-col justify-between text-left bg-white">
                <div>
                  <h3 className="text-base font-serif font-bold text-brand-text group-hover:text-brand-burgundy transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-brand-textMuted line-clamp-2">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-brand-beige/50 flex items-center justify-between">
                  <a
                    href="#quick-enquiry"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-burgundy group-hover:text-brand-burgundySec transition-colors"
                  >
                    <span>{item.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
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
