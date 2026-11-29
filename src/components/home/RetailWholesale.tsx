"use client";

import React, { useEffect, useRef } from "react";
import { Users, Building2, MessageCircle, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BUSINESS_CONFIG } from "@/config/business";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function RetailWholesale() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = cardsRef.current?.children;
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const wholesaleWhatsAppUrl = `https://wa.me/${BUSINESS_CONFIG.whatsapp}?text=${encodeURIComponent(
    "Hello Rahman Textiles, I am contacting from your website regarding Wholesale & Bulk textile enquiries."
  )}`;

  return (
    <section
      ref={sectionRef}
      id="retail-wholesale"
      className="py-14 md:py-20 bg-brand-ivory border-t border-brand-gold/25 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          tag="Service Models"
          title="Retail & Wholesale Services"
          subtitle="Whether shopping for your family's celebrations or sourcing collections for retail, we accommodate your requirements."
        />

        {/* 2 Comparison Cards (Retail vs Wholesale) */}
        <div ref={cardsRef} className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Retail Card */}
          <div className="rounded-xl p-6 sm:p-8 bg-white gold-card-border flex flex-col justify-between shadow-sm transition-all duration-400 hover:shadow-xl hover:-translate-y-1">
            <div>
              <div className="w-12 h-12 rounded-full bg-brand-gold/15 text-brand-burgundy flex items-center justify-center mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-brand-burgundy mb-2.5">
                Retail Showroom Experience
              </h3>
              <p className="text-xs sm:text-sm text-brand-textMuted leading-relaxed mb-6">
                For individuals and families shopping for weddings, festivals, and personal occasions. Visit our Kallakurichi showroom to browse fabrics in person with attentive staff assistance.
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-brand-text mb-8">
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold shrink-0" />
                  <span>Single-piece selections across all saree and clothing ranges</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold shrink-0" />
                  <span>Unstitched fabrics measured and cut by the metre</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold shrink-0" />
                  <span>In-store color matching and personal drapery assistance</span>
                </li>
              </ul>
            </div>
            <div>
              <a
                href="#contact-us"
                className="btn-primary inline-flex items-center justify-center w-full py-3 rounded font-semibold text-xs sm:text-sm shadow transition-all duration-300 hover:scale-102 active:scale-95 gap-2"
              >
                <span>Visit Showroom & Directions</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Wholesale Card */}
          <div className="rounded-xl p-6 sm:p-8 bg-white border-2 border-brand-gold/60 flex flex-col justify-between shadow-md relative overflow-hidden transition-all duration-400 hover:shadow-xl hover:-translate-y-1">
            <div className="absolute top-3 right-3 bg-brand-burgundy text-brand-goldLight text-[10px] font-bold uppercase px-3 py-1 rounded-full tracking-wider">
              Wholesale
            </div>
            <div>
              <div className="w-12 h-12 rounded-full bg-brand-gold/20 text-brand-burgundy flex items-center justify-center mb-4">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-brand-burgundy mb-2.5">
                Wholesale & Bulk Orders
              </h3>
              <p className="text-xs sm:text-sm text-brand-textMuted leading-relaxed mb-6">
                For textile retail shops, boutique owners, tailors, and bulk purchasers. We supply running fabrics by the metre, saree lots, and festive assortments.
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-brand-text mb-8">
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-burgundy shrink-0" />
                  <span>Bulk rolls and fabrics sold by the metre for tailoring establishments</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-burgundy shrink-0" />
                  <span>Direct enquiry channel for stock verification and catalogs</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-burgundy shrink-0" />
                  <span>Transparent wholesale communication directly via WhatsApp</span>
                </li>
              </ul>
            </div>
            <div>
              <a
                href={wholesaleWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold inline-flex items-center justify-center w-full py-3 rounded font-bold text-xs sm:text-sm shadow transition-all duration-300 hover:scale-102 active:scale-95 gap-2"
              >
                <MessageCircle className="w-4 h-4 fill-brand-burgundy text-brand-burgundy shrink-0" />
                <span>Wholesale WhatsApp Enquiry</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
