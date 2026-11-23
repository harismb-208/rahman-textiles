"use client";

import React, { useEffect, useRef } from "react";
import { Sparkles, Layers, Box, HeartHandshake, Store } from "lucide-react";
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
        // Stagger card entrance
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

        // Gentle scale for the circular icon badges
        const iconBadges = containerRef.current?.querySelectorAll(".feature-icon-badge");
        if (iconBadges && iconBadges.length > 0) {
          gsap.fromTo(
            iconBadges,
            { scale: 0.6, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.7,
              stagger: 0.1,
              ease: "back.out(1.6)",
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
      icon: Sparkles,
      title: "Wide Range of Collections",
      desc: "Sarees, fabrics, wedding attire, and readymade family garments under one roof.",
    },
    {
      icon: Layers,
      title: "Premium Quality Products",
      desc: "Carefully curated fabrics with genuine color-fastness, durability, and texture.",
    },
    {
      icon: Box,
      title: "Retail & Wholesale",
      desc: "Individual purchases for families and bulk wholesale metre pricing for retailers.",
    },
    {
      icon: HeartHandshake,
      title: "Customer-Focused Service",
      desc: "Helpful sales staff assisting your textile selection and color matching needs.",
    },
    {
      icon: Store,
      title: "Comfortable Shopping Experience",
      desc: "Spacious showroom in Kallakurichi with well-organized, welcoming counters.",
    },
  ];

  return (
    <section className="py-12 md:py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          title="Why Choose Rahman Textiles"
        />

        {/* 5 Feature Columns */}
        <div ref={containerRef} className="grid grid-cols-2 md:grid-cols-5 gap-4 lg:gap-6 text-center">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group p-4 rounded-xl bg-brand-ivory border border-brand-gold/30 hover:border-brand-gold transition-all duration-400 hover:shadow-lg hover:-translate-y-1.5 flex flex-col items-center justify-between"
              >
                <div className="feature-icon-badge w-12 h-12 rounded-full bg-brand-gold/15 text-brand-burgundy flex items-center justify-center mb-3 transition-transform duration-400 group-hover:scale-110 group-hover:bg-brand-burgundy group-hover:text-white shadow-sm">
                  <Icon className="w-6 h-6 stroke-[1.5]" />
                </div>
                <h4 className="text-xs sm:text-sm font-serif font-bold text-brand-text mb-1.5 group-hover:text-brand-burgundy transition-colors">
                  {item.title}
                </h4>
                <p className="text-[11px] text-brand-textMuted leading-normal">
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
