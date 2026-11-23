"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { VIDEO_ITEMS } from "@/config/business";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function VideoGallery() {
  const [activeModal, setActiveModal] = useState<string | null>(null);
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
          { opacity: 0, y: 35, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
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
  }, []);

  return (
    <section className="py-12 md:py-16 bg-brand-ivory border-t border-b border-brand-gold/25 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Headings */}
        <SectionHeading
          tag="Our Videos"
          title="Watch Our Latest Collections"
        />

        {/* Video Cards Grid */}
        <div className="relative">
          <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VIDEO_ITEMS.map((vid) => (
              <div
                key={vid.id}
                onClick={() => setActiveModal(vid.title)}
                className="group relative rounded-lg overflow-hidden gold-card-border cursor-pointer aspect-video bg-black shadow-md transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl"
              >
                {/* Thumbnail */}
                <Image
                  src={vid.thumbnail}
                  alt={vid.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />

                {/* Dark Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/30" />

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/20 backdrop-blur-sm border-2 border-brand-goldLight flex items-center justify-center text-white transition-all duration-400 group-hover:scale-115 group-hover:bg-brand-burgundy group-hover:border-brand-burgundy shadow-lg">
                    <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-white ml-0.5" />
                  </div>
                </div>

                {/* Video Title Label */}
                <div className="absolute bottom-3 left-3 right-3 text-left">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-brand-gold">
                    {vid.category}
                  </span>
                  <h4 className="text-xs sm:text-sm font-serif font-bold text-white drop-shadow">
                    {vid.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Video Modal Preview */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="relative max-w-2xl w-full bg-brand-dark text-white rounded-xl overflow-hidden p-6 border border-brand-gold/40 shadow-2xl">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close video preview"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-serif font-bold text-brand-goldLight mb-2">
              {activeModal}
            </h3>
            <p className="text-xs text-gray-300 mb-6">
              Explore our latest showroom walkthroughs and textile collection reels on our official YouTube and Instagram channels.
            </p>
            <div className="aspect-video bg-neutral-900 rounded-lg flex flex-col items-center justify-center p-6 text-center border border-white/10">
              <Play className="w-12 h-12 text-brand-gold mb-3 animate-pulse" />
              <p className="text-sm font-semibold text-white mb-4">
                Watch full collection reels on our channels
              </p>
              <div className="flex gap-4">
                <a
                  href="https://youtube.com/@rahmantextiles"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary px-5 py-2.5 rounded text-xs font-semibold shadow transition-transform hover:scale-105"
                >
                  YouTube Channel
                </a>
                <a
                  href="https://instagram.com/rahmantextiles"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold px-5 py-2.5 rounded text-xs font-semibold shadow transition-transform hover:scale-105"
                >
                  Instagram Reels
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
