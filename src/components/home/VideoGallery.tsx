"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play, ChevronLeft, ChevronRight, X } from "lucide-react";
import { VIDEO_ITEMS } from "@/config/business";
import { useLanguage } from "@/context/LanguageContext";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function VideoGallery() {
  const { lang, t } = useLanguage();
  const [activeModal, setActiveModal] = useState<string | null>(null);

  return (
    <section className="py-12 md:py-16 bg-brand-creamWarm/40 border-t border-b border-brand-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Headings */}
        <SectionHeading
          tag={t.ourVideos}
          title={t.watchOurLatestCollections}
        />

        {/* Video Cards Grid */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VIDEO_ITEMS.map((vid) => (
              <div
                key={vid.id}
                onClick={() => setActiveModal(vid.title)}
                className="group relative rounded-lg overflow-hidden gold-card-border cursor-pointer aspect-video bg-black shadow-md transition-all duration-300 hover:scale-[1.02]"
              >
                {/* Thumbnail */}
                <Image
                  src={vid.thumbnail}
                  alt={lang === "ta" ? vid.titleTa : vid.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />

                {/* Dark Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/30" />

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/25 backdrop-blur-sm border-2 border-white flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-[#A90020] group-hover:border-[#A90020] shadow-lg">
                    <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-white ml-0.5" />
                  </div>
                </div>

                {/* Video Title Label */}
                <div className="absolute bottom-3 left-3 right-3 text-left">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-brand-goldLight">
                    {vid.category}
                  </span>
                  <h4 className="text-xs sm:text-sm font-serif font-bold text-white drop-shadow">
                    {lang === "ta" ? vid.titleTa : vid.title}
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
              className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white"
              aria-label="Close video preview"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-serif font-bold text-brand-goldLight mb-2">
              {activeModal}
            </h3>
            <p className="text-xs text-gray-300 mb-6">
              {lang === "ta"
                ? "ரஹ்மான் டெக்ஸ்டைல்ஸின் புதிய ஆடை தொகுப்புகளை எங்கள் அதிகாரப்பூர்வ சமூக வலைத்தள பக்கங்களில் காணுங்கள்."
                : "Explore our latest showroom walkthroughs and textile collection reels on our official YouTube and Instagram pages."}
            </p>
            <div className="aspect-video bg-neutral-900 rounded-lg flex flex-col items-center justify-center p-6 text-center border border-white/10">
              <Play className="w-12 h-12 text-brand-gold mb-3 animate-pulse" />
              <p className="text-sm font-semibold text-white mb-4">
                Watch full reel on our channels
              </p>
              <div className="flex gap-4">
                <a
                  href="https://youtube.com/@rahmantextiles"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-red px-4 py-2 rounded text-xs font-semibold"
                >
                  YouTube Channel
                </a>
                <a
                  href="https://instagram.com/rahmantextiles"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold px-4 py-2 rounded text-xs font-semibold"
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
