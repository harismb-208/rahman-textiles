"use client";

import React, { useState, useEffect, useRef } from "react";
import { Mail, MapPin, Send, CheckCircle2, Facebook, Instagram, Youtube, Twitter } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BUSINESS_CONFIG } from "@/config/business";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    interest: "Sarees",
  });
  const [submitted, setSubmitted] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const blocks = containerRef.current?.children;
      if (blocks) {
        gsap.fromTo(
          blocks,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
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

  const handleQuickEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    const msg = `*Quick Enquiry - Rahman Textiles website*%0A%0A` +
      `*Name:* ${encodeURIComponent(formData.name)}%0A` +
      `*Phone:* ${encodeURIComponent(formData.phone)}%0A` +
      `*Interested in:* ${encodeURIComponent(formData.interest)}%0A` +
      `*Message:* Hello, I would like to enquire about your ${encodeURIComponent(formData.interest)} collection.`;

    const url = `https://wa.me/${BUSINESS_CONFIG.whatsapp}?text=${msg}`;
    window.open(url, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 8000);
  };

  const interests = [
    "Sarees",
    "Women's Clothing",
    "Men's Clothing",
    "Wedding Collections",
    "Kids' Clothing",
    "Fabrics & Dress Materials",
    "Wholesale Enquiry",
    "Other",
  ];

  return (
    <section id="contact-us" className="py-12 md:py-16 bg-white border-t border-brand-beige/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 3 Blocks Row matching reference layout */}
        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          
          {/* Block 1: Get in Touch */}
          <div className="rounded-xl p-6 bg-brand-ivory border border-brand-gold/30 shadow-sm flex flex-col justify-between text-left transition-all duration-400 hover:shadow-lg hover:-translate-y-1">
            <div>
              <div className="w-10 h-10 rounded-full bg-brand-gold/15 text-brand-burgundy flex items-center justify-center mb-4 transition-transform duration-300 hover:scale-110">
                <Mail className="w-5 h-5 text-brand-burgundy" />
              </div>
              <h3 className="text-lg font-serif font-bold text-brand-burgundy mb-2">
                Get in Touch
              </h3>
              <p className="text-xs text-brand-textMuted leading-relaxed mb-4">
                We are here to help you with all your textile, saree and custom fabric requirements.
              </p>
              
              <div className="space-y-1.5 text-xs text-brand-text mb-6">
                <p className="font-semibold text-brand-text">{BUSINESS_CONFIG.phoneDisplay}</p>
                <p className="text-brand-textMuted">{BUSINESS_CONFIG.email}</p>
              </div>
            </div>

            <div>
              <a
                href={`tel:${BUSINESS_CONFIG.phone}`}
                className="btn-primary inline-flex items-center justify-center w-full py-2.5 rounded text-xs font-semibold shadow transition-all duration-300 hover:scale-105 active:scale-95"
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* Block 2: Visit Our Store */}
          <div id="store-locator" className="rounded-xl p-6 bg-brand-ivory border border-brand-gold/30 shadow-sm flex flex-col justify-between text-left transition-all duration-400 hover:shadow-lg hover:-translate-y-1">
            <div>
              <div className="w-10 h-10 rounded-full bg-brand-gold/15 text-brand-burgundy flex items-center justify-center mb-4 transition-transform duration-300 hover:scale-110">
                <MapPin className="w-5 h-5 text-brand-burgundy" />
              </div>
              <h3 className="text-lg font-serif font-bold text-brand-burgundy mb-2">
                Visit Our Store
              </h3>
              <p className="text-xs text-brand-text leading-relaxed font-semibold mb-1">
                {BUSINESS_CONFIG.name}
              </p>
              <p className="text-xs text-brand-textMuted leading-relaxed mb-6">
                Kallakurichi, Tamil Nadu – 606202, India
              </p>
            </div>

            <div>
              <a
                href={BUSINESS_CONFIG.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold inline-flex items-center justify-center w-full py-2.5 rounded text-xs font-bold shadow mb-4 transition-all duration-300 hover:scale-105 active:scale-95"
              >
                Get Directions
              </a>

              {/* Social icons row underneath */}
              <div className="flex items-center justify-center gap-3 pt-2 border-t border-brand-gold/20">
                <a
                  href={BUSINESS_CONFIG.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center text-brand-burgundy hover:bg-brand-burgundy hover:text-white transition-all duration-300 hover:scale-110"
                  aria-label="Facebook"
                >
                  <Facebook className="w-3.5 h-3.5" />
                </a>
                <a
                  href={BUSINESS_CONFIG.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center text-brand-burgundy hover:bg-brand-burgundy hover:text-white transition-all duration-300 hover:scale-110"
                  aria-label="Instagram"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
                <a
                  href={BUSINESS_CONFIG.socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center text-brand-burgundy hover:bg-brand-burgundy hover:text-white transition-all duration-300 hover:scale-110"
                  aria-label="YouTube"
                >
                  <Youtube className="w-3.5 h-3.5" />
                </a>
                <a
                  href={BUSINESS_CONFIG.socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center text-brand-burgundy hover:bg-brand-burgundy hover:text-white transition-all duration-300 hover:scale-110"
                  aria-label="X Twitter"
                >
                  <Twitter className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Block 3: Quick Enquiry Form */}
          <div id="quick-enquiry" className="rounded-xl p-6 bg-brand-ivory border border-brand-gold/30 shadow-sm flex flex-col justify-between text-left transition-all duration-400 hover:shadow-lg hover:-translate-y-1">
            <div>
              <h3 className="text-lg font-serif font-bold text-brand-burgundy mb-1">
                Quick Enquiry
              </h3>
              <p className="text-[11px] text-brand-textMuted mb-4">
                Fill details to connect directly with our sales team on WhatsApp.
              </p>

              {submitted && (
                <div className="mb-3 p-2.5 rounded bg-green-50 border border-green-200 text-green-800 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span>Enquiry formatted! Opening WhatsApp...</span>
                </div>
              )}

              <form onSubmit={handleQuickEnquiry} className="space-y-3">
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your Name"
                  className="w-full px-3.5 py-2.5 rounded border border-brand-beige text-xs focus:outline-none focus:border-brand-burgundy bg-white text-brand-text"
                />

                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="Phone Number"
                  className="w-full px-3.5 py-2.5 rounded border border-brand-beige text-xs focus:outline-none focus:border-brand-burgundy bg-white text-brand-text"
                />

                <select
                  value={formData.interest}
                  onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded border border-brand-beige text-xs focus:outline-none focus:border-brand-burgundy bg-white text-brand-text"
                >
                  {interests.map((opt, i) => (
                    <option key={i} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>

                <button
                  type="submit"
                  className="btn-primary w-full py-2.5 rounded text-xs font-bold tracking-wide shadow flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] active:scale-95 mt-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Enquiry</span>
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
