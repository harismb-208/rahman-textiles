"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Phone, Mail, Clock, MapPin } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { useLanguage } from "@/context/LanguageContext";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { lang, setLang, t } = useLanguage();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative ml-0 mr-auto w-4/5 max-w-xs h-full bg-white shadow-2xl flex flex-col z-50 overflow-y-auto">
        
        {/* Top Header */}
        <div className="p-4 bg-brand-cream border-b border-brand-gold/30 flex items-center justify-between">
          <div className="relative w-36 h-12">
            <Image
              src="/images/logo/rahman-logo-transparent.png"
              alt="Rahman Textiles"
              fill
              className="object-contain"
            />
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-brand-text hover:bg-black/10"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Language switch in drawer */}
        <div className="px-4 py-3 bg-[#A90020] text-white flex items-center justify-between">
          <span className="text-xs font-medium">Select Language / மொழி:</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang("en")}
              className={`px-2 py-0.5 rounded text-xs font-bold ${
                lang === "en" ? "bg-white text-brand-nav" : "text-white/80"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang("ta")}
              className={`px-2 py-0.5 rounded text-xs font-bold ${
                lang === "ta" ? "bg-white text-brand-nav" : "text-white/80"
              }`}
            >
              தமிழ்
            </button>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 py-4 px-4 space-y-2 text-sm font-medium text-brand-text">
          <Link
            href="/"
            onClick={onClose}
            className="block py-2.5 px-3 rounded hover:bg-brand-creamWarm hover:text-brand-nav transition-colors"
          >
            {t.nav.home}
          </Link>
          <a
            href="#sarees-section"
            onClick={onClose}
            className="block py-2.5 px-3 rounded hover:bg-brand-creamWarm hover:text-brand-nav transition-colors"
          >
            {t.categories.sarees}
          </a>
          <a
            href="#category-grid"
            onClick={onClose}
            className="block py-2.5 px-3 rounded hover:bg-brand-creamWarm hover:text-brand-nav transition-colors"
          >
            {t.nav.products}
          </a>
          <a
            href="#retail-wholesale"
            onClick={onClose}
            className="block py-2.5 px-3 rounded hover:bg-brand-creamWarm hover:text-brand-nav transition-colors"
          >
            {t.nav.retailWholesale}
          </a>
          <a
            href="#testimonials"
            onClick={onClose}
            className="block py-2.5 px-3 rounded hover:bg-brand-creamWarm hover:text-brand-nav transition-colors"
          >
            {t.nav.testimonials}
          </a>
          <a
            href="#store-locator"
            onClick={onClose}
            className="block py-2.5 px-3 rounded hover:bg-brand-creamWarm hover:text-brand-nav transition-colors"
          >
            {t.nav.storeLocator}
          </a>
          <a
            href="#about-us"
            onClick={onClose}
            className="block py-2.5 px-3 rounded hover:bg-brand-creamWarm hover:text-brand-nav transition-colors"
          >
            {t.nav.aboutUs}
          </a>
          <a
            href="#contact-us"
            onClick={onClose}
            className="block py-2.5 px-3 rounded hover:bg-brand-creamWarm hover:text-brand-nav transition-colors"
          >
            {t.nav.contactUs}
          </a>
        </div>

        {/* Contact info bottom */}
        <div className="p-4 border-t border-gray-200 bg-gray-50 text-xs text-gray-600 space-y-2.5">
          <div className="flex items-center gap-2">
            <Phone className="w-3.5 h-3.5 text-brand-nav" />
            <span>{BUSINESS_CONFIG.phoneDisplay}</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-3.5 h-3.5 text-brand-nav" />
            <span>{BUSINESS_CONFIG.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-brand-nav" />
            <span>{BUSINESS_CONFIG.openingHours.timing}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-brand-nav" />
            <span>Kallakurichi, Tamil Nadu</span>
          </div>
        </div>

      </div>
    </div>
  );
}
