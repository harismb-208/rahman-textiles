"use client";

import React, { useState, useEffect, useRef } from "react";
import { Users, Building2, Send, CheckCircle2, AlertCircle, MessageCircle } from "lucide-react";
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
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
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

      if (formRef.current) {
        gsap.fromTo(
          formRef.current,
          { opacity: 0, y: 35, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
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

  const validateForm = () => {
    const errs: { [key: string]: string } = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = "Please enter your full name.";
    }

    // Clean phone number (strip whitespace, hyphens, and leading country code)
    const cleanPhone = formData.phone.replace(/[\s\-\(\)]/g, "").replace(/^\+91/, "");
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      errs.phone = "Please enter a valid 10-digit mobile number.";
    }

    if (!formData.cityDistrict.trim()) {
      errs.cityDistrict = "Please enter your city or district.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!validateForm()) return;

    setIsSubmitting(true);

    const cleanPhone = formData.phone.replace(/[\s\-\(\)]/g, "");

    const msg =
      `*Wholesale Enquiry - Rahman Textiles Website*%0A%0A` +
      `*Contact Person:* ${encodeURIComponent(formData.name.trim())}%0A` +
      `*Business/Shop:* ${encodeURIComponent(formData.businessName.trim() || "Retailer/Boutique")}%0A` +
      `*Phone:* ${encodeURIComponent(cleanPhone)}%0A` +
      `*City/District:* ${encodeURIComponent(formData.cityDistrict.trim())}%0A` +
      `*Product Interest:* ${encodeURIComponent(formData.productInterest)}%0A` +
      (formData.approxQuantity.trim()
        ? `*Approx. Quantity:* ${encodeURIComponent(formData.approxQuantity.trim())}%0A`
        : "") +
      (formData.message.trim()
        ? `*Requirements:* ${encodeURIComponent(formData.message.trim())}%0A`
        : "");

    const url = `https://wa.me/${BUSINESS_CONFIG.whatsapp}?text=${msg}`;
    window.open(url, "_blank");

    setSubmitted(true);
    setIsSubmitting(false);

    // Reset feedback after 8 seconds
    setTimeout(() => {
      setSubmitted(false);
    }, 8000);
  };

  const interests = [
    "Sarees",
    "Fabrics & Dress Materials",
    "Women's Clothing",
    "Men's Clothing",
    "Wedding Collections",
    "Kids' Clothing",
    "Other Wholesale Needs",
  ];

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
        <div ref={cardsRef} className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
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
              <ul className="space-y-2.5 text-xs sm:text-sm text-brand-text mb-6">
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                  <span>Single-piece selections across all saree and clothing ranges</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                  <span>Unstitched fabrics measured and cut by the metre</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                  <span>In-store color matching and personal drapery assistance</span>
                </li>
              </ul>
            </div>
            <div>
              <a
                href="#quick-enquiry"
                className="btn-primary inline-flex items-center justify-center w-full py-2.5 rounded font-semibold text-xs sm:text-sm shadow transition-all duration-300 hover:scale-102 active:scale-95"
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
              <div className="w-12 h-12 rounded-full bg-brand-gold/20 text-brand-burgundy flex items-center justify-center mb-4">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-brand-burgundy mb-2.5">
                Wholesale & Bulk Orders
              </h3>
              <p className="text-xs sm:text-sm text-brand-textMuted leading-relaxed mb-6">
                For textile retail shops, boutique owners, tailors, and bulk purchasers. We supply running fabrics by the metre, saree lots, and festive assortments.
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-brand-text mb-6">
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-burgundy" />
                  <span>Bulk rolls and fabrics sold by the metre for tailoring establishments</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-burgundy" />
                  <span>Direct enquiry channel for stock verification and catalogs</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-burgundy" />
                  <span>Transparent wholesale communication directly via WhatsApp</span>
                </li>
              </ul>
            </div>
            <div>
              <a
                href="#wholesale-form"
                className="btn-gold inline-flex items-center justify-center w-full py-2.5 rounded font-bold text-xs sm:text-sm shadow transition-all duration-300 hover:scale-102 active:scale-95"
              >
                Submit Wholesale Enquiry
              </a>
            </div>
          </div>

        </div>

        {/* Dedicated Wholesale Enquiry Form */}
        <div
          ref={formRef}
          id="wholesale-form"
          className="bg-white rounded-xl p-6 sm:p-8 lg:p-10 gold-card-border shadow-lg max-w-4xl mx-auto"
        >
          <div className="text-center mb-6">
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-brand-burgundy">
              Wholesale Enquiry Form
            </h3>
            <p className="text-xs sm:text-sm text-brand-textMuted mt-1">
              Submit your requirement to connect directly with our wholesale desk on WhatsApp
            </p>
          </div>

          {submitted && (
            <div className="mb-6 p-4 rounded-lg bg-green-50 border border-green-200 text-green-800 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
              <p className="text-xs sm:text-sm font-medium">
                Your wholesale enquiry has been prepared. WhatsApp is opening to connect with our showroom team.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <div>
              <label className="block text-xs font-semibold text-brand-text mb-1">
                Your Name <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  if (errors.name) setErrors({ ...errors, name: "" });
                }}
                placeholder="e.g. Ramesh Kumar"
                className={`w-full px-3.5 py-2.5 rounded border text-xs focus:outline-none bg-brand-ivory/30 ${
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
              <label className="block text-xs font-semibold text-brand-text mb-1">
                Business / Shop Name
              </label>
              <input
                type="text"
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                placeholder="e.g. Kumar Boutique / Tailors"
                className="w-full px-3.5 py-2.5 rounded border border-brand-beige text-xs focus:outline-none focus:border-brand-burgundy bg-brand-ivory/30"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-brand-text mb-1">
                Phone Number <span className="text-red-600">*</span>
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => {
                  setFormData({ ...formData, phone: e.target.value });
                  if (errors.phone) setErrors({ ...errors, phone: "" });
                }}
                placeholder="10-digit mobile number"
                className={`w-full px-3.5 py-2.5 rounded border text-xs focus:outline-none bg-brand-ivory/30 ${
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
              <label className="block text-xs font-semibold text-brand-text mb-1">
                City / District <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={formData.cityDistrict}
                onChange={(e) => {
                  setFormData({ ...formData, cityDistrict: e.target.value });
                  if (errors.cityDistrict) setErrors({ ...errors, cityDistrict: "" });
                }}
                placeholder="e.g. Kallakurichi / Salem / Villupuram"
                className={`w-full px-3.5 py-2.5 rounded border text-xs focus:outline-none bg-brand-ivory/30 ${
                  errors.cityDistrict ? "border-red-500" : "border-brand-beige focus:border-brand-burgundy"
                }`}
              />
              {errors.cityDistrict && (
                <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.cityDistrict}</span>
                </p>
              )}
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
                Approximate Quantity (Metres / Pieces)
              </label>
              <input
                type="text"
                value={formData.approxQuantity}
                onChange={(e) => setFormData({ ...formData, approxQuantity: e.target.value })}
                placeholder="e.g. 50 metres / 25 sarees"
                className="w-full px-3.5 py-2.5 rounded border border-brand-beige text-xs focus:outline-none focus:border-brand-burgundy bg-brand-ivory/30"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-brand-text mb-1">
                Message / Specific Fabric Requirements
              </label>
              <textarea
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Share your specific fabric, colour, or saree requirements..."
                className="w-full px-3.5 py-2 rounded border border-brand-beige text-xs focus:outline-none focus:border-brand-burgundy bg-brand-ivory/30 resize-none"
              />
            </div>

            <div className="md:col-span-2 mt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full py-3 rounded font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow transition-all duration-300 hover:scale-[1.01] active:scale-95 disabled:opacity-60"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Submit Wholesale Enquiry on WhatsApp</span>
              </button>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
}
