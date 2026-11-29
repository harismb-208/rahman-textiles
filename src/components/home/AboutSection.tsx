"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight, MapPin, MessageCircle, Check } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BUSINESS_CONFIG } from "@/config/business";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (leftColRef.current) {
        gsap.fromTo(
          leftColRef.current,
          { opacity: 0, x: -35 },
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

      if (rightColRef.current) {
        gsap.fromTo(
          rightColRef.current,
          { opacity: 0, x: 35 },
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const highlights = [
    "Extensive variety of traditional silk, bridal, cotton and party wear sarees",
    "Unstitched dress materials and fabrics sold by the metre for tailoring",
    "Men's dhotis, wedding kurtas, and festive children's clothing",
    "Welcoming showroom shopping experience with personal customer care",
    "Dedicated wholesale enquiry and bulk supply desk for retailers",
  ];

  return (
    <section ref={sectionRef} id="about-us" className="py-14 md:py-20 bg-brand-ivory overflow-hidden border-t border-brand-gold/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          tag="About Rahman Textiles"
          title="A Destination for Quality Textiles in Kallakurichi"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Authentic Showroom Gallery (Dual Real Photos) */}
          <div ref={leftColRef} className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden gold-card-border shadow-md group">
              <Image
                src="/images/shop/interior-01.jpg"
                alt="Rahman Textiles Showroom Saree Counters, Kallakurichi"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute bottom-3 left-3 bg-brand-dark/85 backdrop-blur-sm text-white text-[11px] font-medium px-3 py-1 rounded-full border border-brand-gold/30">
                Showroom Interior · Saree Counters
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden gold-card-border shadow-sm group">
                <Image
                  src="/images/shop/interior-02.jpg"
                  alt="Rahman Textiles Central Showroom Aisle, Kallakurichi"
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute bottom-2 left-2 bg-brand-dark/85 text-white text-[10px] font-medium px-2 py-0.5 rounded border border-brand-gold/30">
                  Central Aisle & Fabrics
                </div>
              </div>

              <div className="p-4 rounded-lg bg-white border border-brand-gold/30 shadow-sm flex flex-col justify-center text-left">
                <p className="text-xs uppercase font-bold tracking-wider text-brand-gold mb-1">
                  Location
                </p>
                <p className="text-xs font-semibold text-brand-burgundy leading-tight">
                  Main Road, Kallakurichi
                </p>
                <p className="text-[11px] text-brand-textMuted mt-1">
                  Open 7 Days a Week <br />
                  {BUSINESS_CONFIG.openingHours.timing}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Genuine Credible Content */}
          <div ref={rightColRef} className="lg:col-span-6 text-left space-y-5">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-brand-burgundy leading-snug">
              Serving Individual Shoppers & Wholesale Buyers with Care
            </h3>

            <p className="text-xs sm:text-sm text-brand-text leading-relaxed">
              Rahman Textiles is an established textile destination situated on the Main Road in Kallakurichi, Tamil Nadu. We offer a comprehensive selection of sarees, unstitched fabrics, and ready-made clothing for the entire family.
            </p>

            <p className="text-xs sm:text-sm text-brand-textMuted leading-relaxed">
              Our showroom operates both as a retail store for families preparing for weddings and festivals, and as a trusted wholesale source for boutique owners, tailors, and textile merchants who purchase fabrics by the metre and sarees in bulk.
            </p>

            {/* Credible Showroom Checklist */}
            <div className="space-y-2.5 pt-2 border-t border-brand-beige">
              {highlights.map((point, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs text-brand-text">
                  <div className="w-4 h-4 rounded-full bg-brand-burgundy text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <span>{point}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-3">
              <a
                href="#contact-us"
                className="btn-primary inline-flex items-center gap-2 px-6 py-2.5 rounded text-xs font-semibold tracking-wide shadow transition-all duration-300 hover:scale-105 active:scale-95"
              >
                <span>Visit Showroom</span>
                <MapPin className="w-3.5 h-3.5" />
              </a>

              <a
                href={`https://wa.me/${BUSINESS_CONFIG.whatsapp}?text=Hello%20Rahman%20Textiles,%20I%20would%20like%20to%20learn%20more%20about%20your%20collections`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold inline-flex items-center gap-2 px-5 py-2.5 rounded text-xs font-bold tracking-wide shadow-sm transition-all duration-300 hover:scale-105 active:scale-95"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
