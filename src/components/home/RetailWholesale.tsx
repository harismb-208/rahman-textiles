"use client";

import React, { useState, useEffect, useRef } from "react";
import { Users, Building2, Send, CheckCircle2 } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BUSINESS_CONFIG } from "@/config/business";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function RetailWholesale() {
  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    phone: "",
    cityDistrict: "",
    productInterest: "Sarees",
    approxQuantity: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Comparison cards reveal
      const cards = cardsRef.current?.children;
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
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

      // Wholesale form reveal
      if (formRef.current) {
        gsap.fromTo(
          formRef.current,
          { opacity: 0, y: 40, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: "power2.out",
            scrollTrigger: {
              trigger: formRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    const msg = `*Wholesale Enquiry - Rahman Textiles website*%0A%0A` +
      `*Name:* ${encodeURIComponent(formData.name)}%0A` +
      `*Business/Shop Name:* ${encodeURIComponent(formData.businessName || "N/A")}%0A` +
      `*Phone:* ${encodeURIComponent(formData.phone)}%0A` +
      `*City/District:* ${encodeURIComponent(formData.cityDistrict || "Kallakurichi")}%0A` +
      `*Product Interest:* ${encodeURIComponent(formData.productInterest)}%0A` +
      `*Approx. Quantity:* ${encodeURIComponent(formData.approxQuantity || "Wholesale bulk")}%0A` +
      `*Message:* ${encodeURIComponent(formData.message || "Please provide catalog and wholesale pricing.")}`;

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
    <section ref={sectionRef} id="retail-wholesale" className="py-14 md:py-20 bg-brand-ivory border-t border-brand-gold/25 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          tag="Retail & Wholesale"
          title="Retail & Wholesale Collections"
          subtitle="Serving individual customers and wholesale buyers with a diverse range of premium textile collections."
        />

        {/* 2 Comparison Cards (Retail vs Wholesale) */}
        <div ref={cardsRef} className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* Retail Card */}
          <div className="rounded-xl p-6 sm:p-8 bg-white gold-card-border flex flex-col justify-between shadow-sm transition-all duration-400 hover:shadow-xl hover:-translate-y-1">
            <div>
              <div className="w-12 h-12 rounded-full bg-brand-gold/15 text-brand-burgundy flex items-center justify-center mb-4 transition-transform duration-300 hover:scale-110">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-brand-burgundy mb-2">
                Retail Experience
              </h3>
              <p className="text-xs sm:text-sm text-brand-textMuted leading-relaxed mb-6">
                For individuals, families, and festival shoppers looking for premium silk sarees, designer salwar materials, men's clothing, and children's collections with personalized assistance.
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-brand-text mb-6">
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                  <span>Personalized in-showroom shopping and fabric matching</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                  <span>Full family collections under one roof</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                  <span>Authentic traditional bridal silk sarees</span>
                </li>
              </ul>
            </div>
            <div>
              <a
                href="#quick-enquiry"
                className="btn-primary inline-flex items-center justify-center w-full py-2.5 rounded font-semibold text-xs sm:text-sm shadow transition-all duration-300 hover:scale-105 active:scale-95"
              >
                Retail Enquiry
              </a>
            </div>
          </div>

          {/* Wholesale Card */}
          <div className="rounded-xl p-6 sm:p-8 bg-white border-2 border-brand-gold/60 flex flex-col justify-between shadow-md relative overflow-hidden transition-all duration-400 hover:shadow-xl hover:-translate-y-1">
            <div className="absolute top-3 right-3 bg-brand-burgundy text-brand-goldLight text-[10px] font-bold uppercase px-3 py-1 rounded-full tracking-wider">
              Wholesale
            </div>
            <div>
              <div className="w-12 h-12 rounded-full bg-brand-gold/20 text-brand-burgundy flex items-center justify-center mb-4 transition-transform duration-300 hover:scale-110">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-brand-burgundy mb-2">
                Wholesale & Bulk Orders
              </h3>
              <p className="text-xs sm:text-sm text-brand-textMuted leading-relaxed mb-6">
                For textile retailers, boutique owners, tailoring establishments, and bulk purchasers from Kallakurichi and surrounding districts. High-volume textile supplies, fabrics by the metre, and competitive wholesale pricing.
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-brand-text mb-6">
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-burgundy" />
                  <span>Fabrics sold by the metre for tailors, boutiques & designers</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-burgundy" />
                  <span>Tiered wholesale volume pricing for retail shops</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-burgundy" />
                  <span>Reliable dispatch and supply across Tamil Nadu</span>
                </li>
              </ul>
            </div>
            <div>
              <a
                href="#wholesale-form"
                className="btn-gold inline-flex items-center justify-center w-full py-2.5 rounded font-bold text-xs sm:text-sm shadow transition-all duration-300 hover:scale-105 active:scale-95"
              >
                Wholesale Enquiry
              </a>
            </div>
          </div>

        </div>

        {/* Dedicated Wholesale Enquiry Form */}
        <div ref={formRef} id="wholesale-form" className="bg-white rounded-xl p-6 sm:p-8 lg:p-10 gold-card-border shadow-lg max-w-4xl mx-auto">
          <div className="text-center mb-6">
            <h4 className="text-xl sm:text-2xl font-serif font-bold text-brand-burgundy">
              Wholesale Enquiry Form
            </h4>
            <p className="text-xs sm:text-sm text-brand-textMuted mt-1">
              Connect with our wholesale desk for catalogs, metre availability & bulk pricing
            </p>
          </div>

          {submitted && (
            <div className="mb-6 p-4 rounded-lg bg-green-50 border border-green-200 text-green-800 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
              <p className="text-xs sm:text-sm font-medium">
                Your wholesale enquiry has been prepared! Opening WhatsApp to connect with our wholesale team.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <div>
              <label className="block text-xs font-semibold text-brand-text mb-1">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Ramesh Kumar"
                className="w-full px-3.5 py-2.5 rounded border border-brand-beige text-xs focus:outline-none focus:border-brand-burgundy bg-brand-ivory/30"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-brand-text mb-1">
                Business / Shop Name
              </label>
              <input
                type="text"
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                placeholder="e.g. Kumar Textiles / Boutique"
                className="w-full px-3.5 py-2.5 rounded border border-brand-beige text-xs focus:outline-none focus:border-brand-burgundy bg-brand-ivory/30"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-brand-text mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 rounded border border-brand-beige text-xs focus:outline-none focus:border-brand-burgundy bg-brand-ivory/30"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-brand-text mb-1">
                City / District
              </label>
              <input
                type="text"
                value={formData.cityDistrict}
                onChange={(e) => setFormData({ ...formData, cityDistrict: e.target.value })}
                placeholder="e.g. Kallakurichi / Salem / Villupuram"
                className="w-full px-3.5 py-2.5 rounded border border-brand-beige text-xs focus:outline-none focus:border-brand-burgundy bg-brand-ivory/30"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-brand-text mb-1">
                Product Interest
              </label>
              <select
                value={formData.productInterest}
                onChange={(e) => setFormData({ ...formData, productInterest: e.target.value })}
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
              <label className="block text-xs font-semibold text-brand-text mb-1">
                Approximate Quantity
              </label>
              <input
                type="text"
                value={formData.approxQuantity}
                onChange={(e) => setFormData({ ...formData, approxQuantity: e.target.value })}
                placeholder="e.g. 100 metres / 50 sarees"
                className="w-full px-3.5 py-2.5 rounded border border-brand-beige text-xs focus:outline-none focus:border-brand-burgundy bg-brand-ivory/30"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-brand-text mb-1">
                Message / Specific Requirements
              </label>
              <textarea
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell us your specific requirement or fabric specifications..."
                className="w-full px-3.5 py-2 rounded border border-brand-beige text-xs focus:outline-none focus:border-brand-burgundy bg-brand-ivory/30 resize-none"
              />
            </div>

            <div className="md:col-span-2 mt-2">
              <button
                type="submit"
                className="btn-primary w-full py-3 rounded font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow transition-all duration-300 hover:scale-[1.01] active:scale-95"
              >
                <Send className="w-4 h-4" />
                <span>Submit Wholesale Enquiry via WhatsApp</span>
              </button>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
}
