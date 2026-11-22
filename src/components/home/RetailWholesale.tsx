"use client";

import React, { useState } from "react";
import { Users, Building2, Send, CheckCircle2 } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { useLanguage } from "@/context/LanguageContext";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function RetailWholesale() {
  const { lang, t } = useLanguage();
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    // Format WhatsApp wholesale message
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

  return (
    <section id="retail-wholesale" className="py-14 md:py-20 bg-brand-creamWarm/30 border-t border-brand-gold/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          tag={t.retailWholesaleTitle}
          title={t.retailWholesaleTitle}
          subtitle={t.retailWholesaleSubtitle}
        />

        {/* 2 Comparison Cards (Retail vs Wholesale) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* Retail Card */}
          <div className="rounded-xl p-6 sm:p-8 bg-white gold-card-border flex flex-col justify-between shadow-sm">
            <div>
              <div className="w-12 h-12 rounded-full bg-brand-gold/15 text-brand-nav flex items-center justify-center mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-brand-text mb-2">
                {t.rw.retailTitle}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
                {t.rw.retailDesc}
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-700 mb-6">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                  <span>{lang === "ta" ? "நேரடி ஷோரூம் பார்வை & உதவி" : "Personalized showroom shopping"}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                  <span>{lang === "ta" ? "அனைத்து குடும்ப உறுப்பினர்களுக்கும் ஆடைகள்" : "Full family collections under one roof"}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                  <span>{lang === "ta" ? "விசேஷ திருமண பட்டு புடவைகள்" : "Authentic bridal silk sarees"}</span>
                </li>
              </ul>
            </div>
            <div>
              <a
                href="#quick-enquiry"
                className="btn-red inline-flex items-center justify-center w-full py-2.5 rounded font-semibold text-xs sm:text-sm"
              >
                {t.rw.retailCta}
              </a>
            </div>
          </div>

          {/* Wholesale Card */}
          <div className="rounded-xl p-6 sm:p-8 bg-white border-2 border-brand-gold flex flex-col justify-between shadow-md relative overflow-hidden">
            <div className="absolute top-3 right-3 bg-brand-nav text-white text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full tracking-wider">
              Wholesale
            </div>
            <div>
              <div className="w-12 h-12 rounded-full bg-brand-gold/20 text-[#8E001A] flex items-center justify-center mb-4">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-brand-text mb-2">
                {t.rw.wholesaleTitle}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
                {t.rw.wholesaleDesc}
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-700 mb-6">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-nav" />
                  <span>{lang === "ta" ? "மீட்டர் முறையில் கிடைக்கும் துணி வகைகள்" : "Fabrics sold by the metre for tailors & designers"}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-nav" />
                  <span>{lang === "ta" ? "மொத்த ஆர்டர்களுக்கு சிறப்பு தள்ளுபடி" : "Tiered volume discounts for retailers"}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-nav" />
                  <span>{lang === "ta" ? "மாவட்டங்கள் முழுவதும் நேரடி சப்ளை" : "Reliable dispatch across Tamil Nadu districts"}</span>
                </li>
              </ul>
            </div>
            <div>
              <a
                href="#wholesale-form"
                className="btn-gold inline-flex items-center justify-center w-full py-2.5 rounded font-bold text-xs sm:text-sm"
              >
                {t.rw.wholesaleCta}
              </a>
            </div>
          </div>

        </div>

        {/* Dedicated Wholesale Enquiry Form */}
        <div id="wholesale-form" className="bg-white rounded-xl p-6 sm:p-8 lg:p-10 gold-card-border shadow-lg max-w-4xl mx-auto">
          <div className="text-center mb-6">
            <h4 className="text-xl sm:text-2xl font-serif font-bold text-brand-nav">
              {t.rw.formTitle}
            </h4>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              {t.rw.formSubtitle}
            </p>
          </div>

          {submitted && (
            <div className="mb-6 p-4 rounded-lg bg-green-50 border border-green-200 text-green-800 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
              <p className="text-xs sm:text-sm font-medium">
                {lang === "ta"
                  ? "உங்கள் மொத்த விற்பனை வினவல் வாட்ஸ்அப்பில் தயார் செய்யப்பட்டுள்ளது!"
                  : "Your wholesale enquiry has been prepared! WhatsApp is opening to connect with our wholesale team."}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t.rw.name} *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Ramesh Kumar"
                className="w-full px-3.5 py-2.5 rounded border border-gray-300 text-xs focus:outline-none focus:border-brand-nav"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t.rw.businessName}
              </label>
              <input
                type="text"
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                placeholder="e.g. Kumar Textiles / Boutique"
                className="w-full px-3.5 py-2.5 rounded border border-gray-300 text-xs focus:outline-none focus:border-brand-nav"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t.rw.phone} *
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 rounded border border-gray-300 text-xs focus:outline-none focus:border-brand-nav"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t.rw.cityDistrict}
              </label>
              <input
                type="text"
                value={formData.cityDistrict}
                onChange={(e) => setFormData({ ...formData, cityDistrict: e.target.value })}
                placeholder="e.g. Kallakurichi / Salem / Villupuram"
                className="w-full px-3.5 py-2.5 rounded border border-gray-300 text-xs focus:outline-none focus:border-brand-nav"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t.rw.productInterest}
              </label>
              <select
                value={formData.productInterest}
                onChange={(e) => setFormData({ ...formData, productInterest: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded border border-gray-300 text-xs focus:outline-none focus:border-brand-nav bg-white"
              >
                {t.interests.map((opt, i) => (
                  <option key={i} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t.rw.approxQuantity}
              </label>
              <input
                type="text"
                value={formData.approxQuantity}
                onChange={(e) => setFormData({ ...formData, approxQuantity: e.target.value })}
                placeholder="e.g. 100 metres / 50 sarees"
                className="w-full px-3.5 py-2.5 rounded border border-gray-300 text-xs focus:outline-none focus:border-brand-nav"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t.rw.message}
              </label>
              <textarea
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell us your specific requirement or fabric specifications..."
                className="w-full px-3.5 py-2 rounded border border-gray-300 text-xs focus:outline-none focus:border-brand-nav resize-none"
              />
            </div>

            <div className="md:col-span-2 mt-2">
              <button
                type="submit"
                className="btn-red w-full py-3 rounded font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow"
              >
                <Send className="w-4 h-4" />
                <span>{t.rw.submit}</span>
              </button>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
}
