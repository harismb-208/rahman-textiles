"use client";

import React, { useState } from "react";
import { Mail, MapPin, Send, CheckCircle2, Facebook, Instagram, Youtube, Twitter, Phone } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { useLanguage } from "@/context/LanguageContext";

export function ContactSection() {
  const { lang, t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    interest: "Sarees",
  });
  const [submitted, setSubmitted] = useState(false);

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

  return (
    <section id="contact-us" className="py-12 md:py-16 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 3 Blocks Row matching reference screenshot */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          
          {/* Block 1: Get in Touch */}
          <div className="rounded-xl p-6 bg-brand-creamWarm/40 border border-brand-gold/30 shadow-sm flex flex-col justify-between text-left">
            <div>
              <div className="w-10 h-10 rounded-full bg-brand-gold/15 text-brand-nav flex items-center justify-center mb-4">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif font-bold text-brand-text mb-2">
                {t.contactRow.getInTouch}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed mb-4">
                {t.contactRow.getInTouchDesc}
              </p>
              
              <div className="space-y-1.5 text-xs text-gray-700 mb-6">
                <p className="font-semibold">{BUSINESS_CONFIG.phoneDisplay}</p>
                <p className="text-gray-500">{BUSINESS_CONFIG.email}</p>
              </div>
            </div>

            <div>
              <a
                href={`tel:${BUSINESS_CONFIG.phone}`}
                className="btn-red inline-flex items-center justify-center w-full py-2.5 rounded text-xs font-semibold shadow"
              >
                {t.contactRow.contactUsBtn}
              </a>
            </div>
          </div>

          {/* Block 2: Visit Our Store */}
          <div id="store-locator" className="rounded-xl p-6 bg-brand-creamWarm/40 border border-brand-gold/30 shadow-sm flex flex-col justify-between text-left">
            <div>
              <div className="w-10 h-10 rounded-full bg-brand-gold/15 text-brand-nav flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif font-bold text-brand-text mb-2">
                {t.contactRow.visitStore}
              </h3>
              <p className="text-xs text-gray-700 leading-relaxed font-medium mb-1">
                {BUSINESS_CONFIG.name}
              </p>
              <p className="text-xs text-gray-600 leading-relaxed mb-6">
                {t.contactRow.visitStoreAddress}
              </p>
            </div>

            <div>
              <a
                href={BUSINESS_CONFIG.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold inline-flex items-center justify-center w-full py-2.5 rounded text-xs font-bold shadow mb-4"
              >
                {t.contactRow.getDirections}
              </a>

              {/* Social icons row underneath */}
              <div className="flex items-center justify-center gap-3 pt-2 border-t border-brand-gold/20">
                <a
                  href={BUSINESS_CONFIG.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-600 hover:text-brand-nav"
                  aria-label="Facebook"
                >
                  <Facebook className="w-3.5 h-3.5" />
                </a>
                <a
                  href={BUSINESS_CONFIG.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-600 hover:text-brand-nav"
                  aria-label="Instagram"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
                <a
                  href={BUSINESS_CONFIG.socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-600 hover:text-brand-nav"
                  aria-label="YouTube"
                >
                  <Youtube className="w-3.5 h-3.5" />
                </a>
                <a
                  href={BUSINESS_CONFIG.socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-600 hover:text-brand-nav"
                  aria-label="X Twitter"
                >
                  <Twitter className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Block 3: Quick Enquiry Form */}
          <div id="quick-enquiry" className="rounded-xl p-6 bg-brand-creamWarm/40 border border-brand-gold/30 shadow-sm flex flex-col justify-between text-left">
            <div>
              <h3 className="text-lg font-serif font-bold text-brand-text mb-1">
                {t.contactRow.quickEnquiry}
              </h3>
              <p className="text-[11px] text-gray-500 mb-4">
                {lang === "ta"
                  ? "விவரங்களை நிரப்பினால் வாட்ஸ்அப்பில் நேரடியாக தொடர்பு கொள்ளலாம்."
                  : "Fill details to chat directly with our sales desk on WhatsApp."}
              </p>

              {submitted && (
                <div className="mb-3 p-2.5 rounded bg-green-50 border border-green-200 text-green-800 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span>Enquiry submitted to WhatsApp!</span>
                </div>
              )}

              <form onSubmit={handleQuickEnquiry} className="space-y-3">
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={t.contactRow.namePlaceholder}
                  className="w-full px-3 py-2 rounded border border-gray-300 text-xs focus:outline-none focus:border-brand-nav bg-white"
                />

                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder={t.contactRow.phonePlaceholder}
                  className="w-full px-3 py-2 rounded border border-gray-300 text-xs focus:outline-none focus:border-brand-nav bg-white"
                />

                <select
                  value={formData.interest}
                  onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                  className="w-full px-3 py-2 rounded border border-gray-300 text-xs focus:outline-none focus:border-brand-nav bg-white text-gray-700"
                >
                  {t.interests.map((opt, i) => (
                    <option key={i} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>

                <button
                  type="submit"
                  className="btn-red w-full py-2.5 rounded text-xs font-bold tracking-wide shadow flex items-center justify-center gap-2 transition-transform active:scale-95 mt-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{t.contactRow.sendEnquiryBtn}</span>
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
