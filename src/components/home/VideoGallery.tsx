"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ExternalLink, Instagram, Youtube } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LOOKBOOK_ITEMS, BUSINESS_CONFIG } from "@/config/business";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function VideoGallery() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const cards = containerRef.current?.children;
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 30, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-12 md:py-16 bg-white border-t border-b border-brand-gold/25 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Headings */}
        <SectionHeading
          tag="Collection Lookbook"
          title="Curated Weaves & Visual Highlights"
          subtitle="Explore the texture, zari craftsmanship, and drape of our latest showroom arrivals."
        />

        {/* Lookbook Cards Grid */}
        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LOOKBOOK_ITEMS.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-xl overflow-hidden gold-card-border bg-white shadow-sm flex flex-col justify-between transition-all duration-400 hover:-translate-y-1.5 hover:shadow-xl"
            >
              {/* Image Preview */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-dark">
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute top-3 left-3 bg-brand-burgundy/90 text-white text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded shadow">
                  {item.category}
                </div>
              </div>

              {/* Editorial Description */}
              <div className="p-5 flex-1 flex flex-col justify-between text-left">
                <div>
                  <h3 className="text-base font-serif font-bold text-brand-burgundy mb-1.5 group-hover:text-brand-burgundySec transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-brand-textMuted leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-brand-beige flex items-center justify-between">
                  <a
                    href={item.socialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-burgundy hover:text-brand-gold transition-colors"
                  >
                    {item.platform === "Instagram" ? (
                      <Instagram className="w-3.5 h-3.5" />
                    ) : (
                      <Youtube className="w-3.5 h-3.5" />
                    )}
                    <span>View on {item.platform}</span>
                    <ExternalLink className="w-3 h-3 ml-0.5" />
                  </a>

                  <a
                    href={`https://wa.me/${BUSINESS_CONFIG.whatsapp}?text=Hello%20Rahman%20Textiles,%20I%20am%20enquiring%20about%20your%20${encodeURIComponent(item.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-medium text-brand-gold hover:underline"
                  >
                    Enquire Now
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
