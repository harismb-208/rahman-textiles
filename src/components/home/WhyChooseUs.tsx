"use client";

import React, { useEffect, useRef } from "react";
import { Layers, Box, Sparkles, MapPin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChooseUs() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const items = containerRef.current?.children;
      if (items) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );

        const iconBadges = containerRef.current?.querySelectorAll(".feature-icon-badge");
        if (iconBadges && iconBadges.length > 0) {
          gsap.fromTo(
            iconBadges,
            { scale: 0.7, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.7,
              stagger: 0.1,
              ease: "back.out(1.5)",
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top 85%",
                once: true,
              },
            }
          );
        }
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      icon: Layers,
      title: "A Variety of Collections",
      desc: "Traditional silk sarees, festive garments, and fabrics by the metre under one roof.",
    },
    {
      icon: Box,
      title: "Retail & Wholesale",
      desc: "Serving individual shoppers, families, and bulk wholesale buyers across districts.",
    },
    {
      icon: Sparkles,
      title: "Textiles for Every Occasion",
      desc: "Curated selections for weddings, festival celebrations, everyday wear, and custom tailoring.",
    },
    {
      icon: MapPin,
      title: "Visit Us in Kallakurichi",
      desc: "Conveniently located showroom in the town centre with warm, attentive in-person service.",
    },
  ];

  return (
    <section className="py-12 md:py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          title="Why Choose Rahman Textiles"
          subtitle="Honest quality, product variety, and dedicated customer care for all your textile needs."
        />

        {/* 4 Feature Columns: Clean, balanced, credible */}
        <div ref={containerRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group p-6 rounded-xl bg-brand-ivory border border-brand-gold/30 hover:border-brand-gold transition-all duration-400 hover:shadow-lg hover:-translate-y-1.5 flex flex-col items-center justify-between"
              >
                <div className="feature-icon-badge w-12 h-12 rounded-full bg-brand-gold/15 text-brand-burgundy flex items-center justify-center mb-4 transition-transform duration-400 group-hover:scale-110 group-hover:bg-brand-burgundy group-hover:text-white shadow-sm">
                  <Icon className="w-5 h-5 stroke-[1.75]" />
                </div>
                <h3 className="text-base font-serif font-bold text-brand-text mb-2 group-hover:text-brand-burgundy transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-brand-textMuted leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
