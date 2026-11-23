"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SectionHeadingProps {
  tag?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
  dark?: boolean;
}

export function SectionHeading({
  tag,
  title,
  subtitle,
  centered = true,
  className = "",
  dark = false,
}: SectionHeadingProps) {
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !headingRef.current) return;

    const ctx = gsap.context(() => {
      const items = headingRef.current?.children;
      if (items) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    }, headingRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={headingRef}
      className={`mb-10 ${centered ? "text-center" : "text-left"} ${className}`}
    >
      {tag && (
        <div className="flex items-center justify-center gap-3 mb-2.5">
          <div className="w-10 h-[1px] bg-brand-gold/60" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-brand-gold">
            {tag}
          </span>
          <div className="w-10 h-[1px] bg-brand-gold/60" />
        </div>
      )}
      <h2
        className={`text-2xl sm:text-3xl lg:text-4xl font-serif font-bold tracking-tight ${
          dark ? "text-white" : "text-brand-burgundy"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-2.5 text-xs sm:text-sm max-w-2xl mx-auto ${
            dark ? "text-gray-300" : "text-brand-textMuted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
