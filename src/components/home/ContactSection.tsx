"use client";

import React, { useState, useEffect, useRef } from "react";
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, MessageCircle, Phone, Clock, Facebook, Instagram, Youtube, Twitter } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BUSINESS_CONFIG } from "@/config/business";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    interest: "Sarees",
    message: "",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  const validateForm = () => {
    const errs: { [key: string]: string } = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = "Please enter your full name.";
    }

    const cleanPhone = formData.phone.replace(/[\s\-\(\)]/g, "").replace(/^\+91/, "");
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      errs.phone = "Please enter a valid 10-digit mobile number.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleQuickEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!validateForm()) return;

    setIsSubmitting(true);
    const cleanPhone = formData.phone.replace(/[\s\-\(\)]/g, "");

    const msg =
      `*Quick Enquiry - Rahman Textiles Website*%0A%0A` +
      `*Name:* ${encodeURIComponent(formData.name.trim())}%0A` +
      `*Phone:* ${encodeURIComponent(cleanPhone)}%0A` +
      `*Interest:* ${encodeURIComponent(formData.interest)}%0A` +
      (formData.message.trim()
        ? `*Message:* ${encodeURIComponent(formData.message.trim())}`
        : `*Message:* Hello, I would like to enquire about your ${encodeURIComponent(formData.interest)} collection.`);

    const url = `https://wa.me/${BUSINESS_CONFIG.whatsapp}?text=${msg}`;
    window.open(url, "_blank");

    setSubmitted(true);
    setIsSubmitting(false);

    setTimeout(() => {
      setSubmitted(false);
    }, 8000);
  };

  const interests = [
    "Sarees",
    "Women's Clothing",
    "Men's Clothing",
    "Wedding Collections",
    "Kids' Clothing",
    "Fabrics & Dress Materials",
    "Wholesale Enquiry",
    "General Enquiry",
  ];

  return (
    <section id="contact-us" className="py-14 md:py-20 bg-white border-t border-brand-beige/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          tag="Get In Touch"
          title="Contact & Showroom Location"
          subtitle="Reach out directly via phone or WhatsApp, or visit our showroom on Main Road, Kallakurichi."
        />

        {/* 3 Balanced Blocks: Get in Touch, Store Locator with Map, Quick Enquiry */}
        <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          
          {/* Block 1: Direct Contact */}
          <div className="rounded-xl p-6 sm:p-7 bg-brand-ivory border border-brand-gold/30 shadow-sm flex flex-col justify-between text-left transition-all duration-400 hover:shadow-lg hover:-translate-y-1">
            <div>
              <div className="w-11 h-11 rounded-full bg-brand-gold/15 text-brand-burgundy flex items-center justify-center mb-4">
                <Phone className="w-5 h-5 text-brand-burgundy" />
              </div>
              <h3 className="text-xl font-serif font-bold text-brand-burgundy mb-2">
                Call & Message Us
              </h3>
              <p className="text-xs text-brand-textMuted leading-relaxed mb-6">
                Have a question regarding fabric metres, saree availability, or showroom visits? Connect with our team.
              </p>
              
              <div className="space-y-4 text-xs text-brand-text mb-6">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-brand-text">{BUSINESS_CONFIG.phoneDisplay}</p>
                    <p className="text-[11px] text-brand-textMuted">Call Us Directly</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-brand-text">{BUSINESS_CONFIG.email}</p>
                    <p className="text-[11px] text-brand-textMuted">Send an Email</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-brand-text">{BUSINESS_CONFIG.openingHours.days}</p>
                    <p className="text-[11px] text-brand-textMuted">{BUSINESS_CONFIG.openingHours.timing}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-brand-gold/20">
              <a
                href={`tel:${BUSINESS_CONFIG.phone}`}
                className="btn-primary inline-flex items-center justify-center w-full py-2.5 rounded text-xs font-semibold shadow transition-all duration-300 hover:scale-102 active:scale-95"
              >
                Call {BUSINESS_CONFIG.phoneDisplay}
              </a>
              <a
                href={`https://wa.me/${BUSINESS_CONFIG.whatsapp}?text=Hello%20Rahman%20Textiles,%20I%20have%20an%20enquiry`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-2 rounded text-xs font-semibold text-[#25D366] border border-[#25D366]/40 hover:bg-[#25D366]/10 transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Block 2: Store Locator & Directions */}
          <div
            id="store-locator"
            className="rounded-xl p-6 sm:p-7 bg-brand-ivory border border-brand-gold/30 shadow-sm flex flex-col justify-between text-left transition-all duration-400 hover:shadow-lg hover:-translate-y-1"
          >
            <div>
              <div className="w-11 h-11 rounded-full bg-brand-gold/15 text-brand-burgundy flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5 text-brand-burgundy" />
              </div>
              <h3 className="text-xl font-serif font-bold text-brand-burgundy mb-2">
                Visit Our Showroom
              </h3>
              <p className="text-xs text-brand-text leading-relaxed font-semibold mb-1">
                {BUSINESS_CONFIG.name}
              </p>
              <p className="text-xs text-brand-textMuted leading-relaxed mb-4">
                Main Road, Kallakurichi, Tamil Nadu – 606202, India
              </p>

              {/* Embedded Interactive Map Preview */}
              <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden border border-brand-gold/40 mb-4 shadow-sm">
                <iframe
                  src={BUSINESS_CONFIG.address.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Rahman Textiles Kallakurichi Location Map"
                  className="w-full h-full"
                />
              </div>
            </div>

            <div>
              <a
                href={BUSINESS_CONFIG.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold inline-flex items-center justify-center gap-2 w-full py-2.5 rounded text-xs font-bold shadow mb-4 transition-all duration-300 hover:scale-102 active:scale-95"
              >
                <MapPin className="w-4 h-4" />
                <span>Get Google Maps Directions</span>
              </a>

              {/* Verified Social Channels */}
              <div className="flex items-center justify-center gap-3 pt-2 border-t border-brand-gold/20">
                <a
                  href={BUSINESS_CONFIG.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-brand-burgundy hover:bg-brand-burgundy hover:text-white transition-all duration-300"
                  aria-label="Facebook"
                >
                  <Facebook className="w-3.5 h-3.5" />
                </a>
                <a
                  href={BUSINESS_CONFIG.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-brand-burgundy hover:bg-brand-burgundy hover:text-white transition-all duration-300"
                  aria-label="Instagram"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
                <a
                  href={BUSINESS_CONFIG.socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-brand-burgundy hover:bg-brand-burgundy hover:text-white transition-all duration-300"
                  aria-label="YouTube"
                >
                  <Youtube className="w-3.5 h-3.5" />
                </a>
                <a
                  href={BUSINESS_CONFIG.socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-brand-burgundy hover:bg-brand-burgundy hover:text-white transition-all duration-300"
                  aria-label="X Twitter"
                >
                  <Twitter className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Block 3: Validated Quick Enquiry Form */}
          <div
            id="quick-enquiry"
            className="rounded-xl p-6 sm:p-7 bg-brand-ivory border border-brand-gold/30 shadow-sm flex flex-col justify-between text-left transition-all duration-400 hover:shadow-lg hover:-translate-y-1"
          >
            <div>
              <div className="w-11 h-11 rounded-full bg-brand-gold/15 text-brand-burgundy flex items-center justify-center mb-4">
                <Send className="w-5 h-5 text-brand-burgundy" />
              </div>
              <h3 className="text-xl font-serif font-bold text-brand-burgundy mb-1">
                Quick Enquiry
              </h3>
              <p className="text-xs text-brand-textMuted mb-4">
                Send your question directly to our sales desk on WhatsApp.
              </p>

              {submitted && (
                <div className="mb-4 p-3 rounded-lg bg-green-50 border border-green-200 text-green-800 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span>Your enquiry is formatted. WhatsApp is opening...</span>
                </div>
              )}

              <form onSubmit={handleQuickEnquiry} className="space-y-3.5">
                <div>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: "" });
                    }}
                    placeholder="Your Full Name *"
                    className={`w-full px-3.5 py-2.5 rounded border text-xs focus:outline-none bg-white text-brand-text ${
                      errors.name ? "border-red-500" : "border-brand-beige focus:border-brand-burgundy"
                    }`}
                  />
                  {errors.name && (
                    <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData({ ...formData, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: "" });
                    }}
                    placeholder="10-digit mobile number *"
                    className={`w-full px-3.5 py-2.5 rounded border text-xs focus:outline-none bg-white text-brand-text ${
                      errors.phone ? "border-red-500" : "border-brand-beige focus:border-brand-burgundy"
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div>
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
                </div>

                <div>
                  <textarea
                    rows={2}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Message or specific questions (Optional)"
                    className="w-full px-3.5 py-2 rounded border border-brand-beige text-xs focus:outline-none focus:border-brand-burgundy bg-white text-brand-text resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full py-2.5 rounded text-xs font-bold tracking-wide shadow flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] active:scale-95 disabled:opacity-60"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Enquiry via WhatsApp</span>
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
