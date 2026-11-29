"use client";

import React, { useEffect, useRef } from "react";
import { ExternalLink, Instagram, MessageCircle, Play } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LOOKBOOK_ITEMS, BUSINESS_CONFIG } from "@/config/business";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function VideoGallery() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1. GSAP Scroll Entrance Animation
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!prefersReducedMotion && containerRef.current) {
        const ctx = gsap.context(() => {
          const cards = containerRef.current?.children;
          if (cards) {
            gsap.fromTo(
              cards,
              { opacity: 0, y: 30, scale: 0.98 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                stagger: 0.15,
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
      }
    }
  }, []);

  useEffect(() => {
    // 2. Official Instagram Embed Script Processing
    if (typeof window === "undefined") return;

    const SCRIPT_ID = "instagram-embed-script";
    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;

    const processEmbeds = () => {
      try {
        if ((window as unknown as { instgrm?: { Embeds?: { process: () => void } } }).instgrm?.Embeds) {
          (window as unknown as { instgrm: { Embeds: { process: () => void } } }).instgrm.Embeds.process();
        }
      } catch (err) {
        console.warn("Instagram embeds processing notice:", err);
      }
    };

    if (!script) {
      script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;
      script.defer = true;
      script.onload = processEmbeds;
      document.body.appendChild(script);
    } else {
      processEmbeds();
    }
  }, []);

  return (
    <section id="lookbook" className="py-14 md:py-20 bg-white border-t border-b border-brand-gold/25 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Headings - Exact preserved text as requested */}
        <SectionHeading
          tag="Collection Lookbook"
          title="Curated Weaves & Visual Highlights"
          subtitle="Explore the texture, zari craftsmanship, and drape of our latest showroom arrivals."
        />

        {/* 3 Instagram Reel Cards */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto"
        >
          {LOOKBOOK_ITEMS.map((item, index) => (
            <div
              key={item.id}
              className="group relative rounded-xl overflow-hidden gold-card-border bg-white shadow-sm flex flex-col justify-between transition-all duration-400 hover:-translate-y-1 hover:shadow-xl w-full max-w-md mx-auto"
            >
              {/* Card Header with Badges */}
              <div className="p-4 bg-brand-ivory/50 border-b border-brand-beige/60 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] flex items-center justify-center text-white shrink-0 shadow-xs">
                    <Instagram className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-brand-burgundy">
                    Reel {index + 1}
                  </span>
                </div>
                <span className="text-[11px] font-medium bg-brand-gold/15 text-brand-burgundy px-2.5 py-0.5 rounded-full border border-brand-gold/30">
                  {item.category}
                </span>
              </div>

              {/* Instagram Reel Embed Player */}
              <div className="relative w-full bg-neutral-900 overflow-hidden flex items-center justify-center min-h-[480px] sm:min-h-[500px]">
                <iframe
                  src={item.embedUrl}
                  title={`Rahman Textiles - ${item.title}`}
                  className="w-full h-full min-h-[480px] sm:min-h-[500px] border-0"
                  scrolling="no"
                  allowFullScreen
                  allow="encrypted-media; picture-in-picture"
                  loading="lazy"
                />
              </div>

              {/* Editorial Description & Action Buttons */}
              <div className="p-5 flex-1 flex flex-col justify-between text-left bg-white">
                <div>
                  <h3 className="text-base font-serif font-bold text-brand-burgundy mb-1.5 group-hover:text-brand-burgundySec transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-brand-textMuted leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-brand-beige flex items-center justify-between gap-2">
                  <a
                    href={item.reelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-burgundy hover:text-brand-gold transition-colors py-1"
                    title="Watch this Reel on Instagram"
                  >
                    <Instagram className="w-3.5 h-3.5 text-[#ee2a7b]" />
                    <span>View on Instagram</span>
                    <ExternalLink className="w-3 h-3 ml-0.5 opacity-70" />
                  </a>

                  <a
                    href={`https://wa.me/${BUSINESS_CONFIG.whatsapp}?text=${encodeURIComponent(
                      `Hello Rahman Textiles, I watched your Instagram Reel (${item.title}) and would like to enquire about availability and pricing.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-burgundy bg-brand-gold/20 hover:bg-brand-gold hover:text-white px-2.5 py-1 rounded transition-colors"
                  >
                    <MessageCircle className="w-3 h-3 text-brand-burgundy group-hover:text-white" />
                    <span>Enquire</span>
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Showroom Channel Link */}
        <div className="mt-10 text-center">
          <a
            href={BUSINESS_CONFIG.socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-brand-burgundy hover:text-brand-gold transition-colors"
          >
            <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] flex items-center justify-center text-white shrink-0">
              <Instagram className="w-3 h-3" />
            </div>
            <span>Follow @rahmantextiles_kallakurichi on Instagram for Daily Arrivals</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
}
