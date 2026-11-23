"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TESTIMONIALS_DATA } from "@/config/business";

export function AboutSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const aboutImageRef = useRef<HTMLDivElement>(null);
  const aboutTextRef = useRef<HTMLDivElement>(null);
  const testimonialCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Image reveals from left
      if (aboutImageRef.current) {
        gsap.fromTo(
          aboutImageRef.current,
          { opacity: 0, x: -45 },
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

      // About text reveals from right
      if (aboutTextRef.current) {
        gsap.fromTo(
          aboutTextRef.current,
          { opacity: 0, x: 45 },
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

      // Testimonial card reveals smoothly from bottom
      if (testimonialCardRef.current) {
        gsap.fromTo(
          testimonialCardRef.current,
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power2.out",
            scrollTrigger: {
              trigger: testimonialCardRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const testimonial = TESTIMONIALS_DATA[activeTestimonial];

  return (
    <section ref={sectionRef} id="about-us" className="py-12 md:py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          
          {/* Left Block: About Rahman Textiles (7 Cols) */}
          <div className="lg:col-span-7 bg-brand-ivory rounded-xl p-5 sm:p-6 lg:p-8 border border-brand-gold/30 shadow-sm flex flex-col md:flex-row gap-6 items-center">
            
            {/* Real Shop Interior Photo reveals from left */}
            <div
              ref={aboutImageRef}
              className="relative w-full md:w-5/12 aspect-[4/3] rounded-lg overflow-hidden gold-card-border shrink-0 shadow-md group"
            >
              <Image
                src="/images/shop/interior-01.jpg"
                alt="Rahman Textiles Kallakurichi Showroom Interior"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Content reveals from right */}
            <div ref={aboutTextRef} className="flex-1 text-left">
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-brand-burgundy mb-2.5">
                About Rahman Textiles
              </h3>
              <p className="text-xs sm:text-sm text-brand-text leading-relaxed mb-3">
                Rahman Textiles is a trusted destination for quality textiles in Kallakurichi, offering a wide range of sarees, fabrics and ready-made clothing. We serve both individual customers and wholesale buyers with variety, quality and customer care.
              </p>
              <p className="text-xs text-brand-textMuted leading-relaxed mb-5 hidden sm:block">
                Whether you are looking for timeless bridal silks, festive attire for the family, or unstitched fabrics sold by the metre for custom tailoring, our showroom is committed to providing genuine value and warm hospitality.
              </p>
              <div>
                <a
                  href="#store-locator"
                  className="btn-gold inline-flex items-center gap-2 px-5 py-2.5 rounded text-xs font-bold tracking-wide shadow-sm transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  <span>Know More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Block: Testimonials reveals smoothly (5 Cols) */}
          <div
            ref={testimonialCardRef}
            id="testimonials"
            className="lg:col-span-5 bg-brand-ivory rounded-xl p-5 sm:p-6 lg:p-8 border border-brand-gold/30 shadow-sm flex flex-col justify-between transition-all duration-400 hover:shadow-lg"
          >
            <div>
              <h3 className="text-lg sm:text-xl font-serif font-bold text-brand-burgundy mb-4 text-left">
                What Our Customers Say
              </h3>

              <div className="flex items-center gap-1 text-brand-gold mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                ))}
              </div>

              <blockquote className="text-xs sm:text-sm italic text-brand-text leading-relaxed min-h-[70px] text-left">
                &ldquo;{testimonial.content}&rdquo;
              </blockquote>
            </div>

            <div className="mt-4 pt-4 border-t border-brand-gold/25 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-brand-gold shrink-0">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-brand-text">{testimonial.name}</p>
                  <p className="text-[11px] text-brand-textMuted">
                    {testimonial.role} • {testimonial.location}
                  </p>
                </div>
              </div>

              {/* Dots */}
              <div className="flex items-center gap-1.5">
                {TESTIMONIALS_DATA.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTestimonial(i)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      i === activeTestimonial ? "bg-brand-burgundy w-5" : "bg-brand-gold/40 w-2.5 hover:bg-brand-gold"
                    }`}
                    aria-label={`Testimonial slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
