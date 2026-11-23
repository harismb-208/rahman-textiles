"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Phone, Mail, Clock, MapPin } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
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
        <div className="p-4 bg-brand-ivory border-b border-brand-gold/30 flex items-center justify-between">
          <div className="relative w-36 h-14">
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
            <X className="w-5 h-5 text-brand-burgundy" />
          </button>
        </div>

        {/* Navigation Links (English Only) */}
        <div className="flex-1 py-4 px-4 space-y-1 text-sm font-medium text-brand-text">
          <Link
            href="/"
            onClick={onClose}
            className="block py-2.5 px-3 rounded hover:bg-brand-ivory hover:text-brand-burgundy transition-colors font-semibold"
          >
            HOME
          </Link>
          <a
            href="#sarees-section"
            onClick={onClose}
            className="block py-2.5 px-3 rounded hover:bg-brand-ivory hover:text-brand-burgundy transition-colors"
          >
            Sarees Collection
          </a>
          <a
            href="#category-grid"
            onClick={onClose}
            className="block py-2.5 px-3 rounded hover:bg-brand-ivory hover:text-brand-burgundy transition-colors"
          >
            Explore Collections
          </a>
          <a
            href="#retail-wholesale"
            onClick={onClose}
            className="block py-2.5 px-3 rounded hover:bg-brand-ivory hover:text-brand-burgundy transition-colors"
          >
            Retail & Wholesale
          </a>
          <a
            href="#testimonials"
            onClick={onClose}
            className="block py-2.5 px-3 rounded hover:bg-brand-ivory hover:text-brand-burgundy transition-colors"
          >
            Testimonials
          </a>
          <a
            href="#store-locator"
            onClick={onClose}
            className="block py-2.5 px-3 rounded hover:bg-brand-ivory hover:text-brand-burgundy transition-colors"
          >
            Store Locator
          </a>
          <a
            href="#about-us"
            onClick={onClose}
            className="block py-2.5 px-3 rounded hover:bg-brand-ivory hover:text-brand-burgundy transition-colors"
          >
            About Us
          </a>
          <a
            href="#contact-us"
            onClick={onClose}
            className="block py-2.5 px-3 rounded hover:bg-brand-ivory hover:text-brand-burgundy transition-colors"
          >
            Contact Us
          </a>
        </div>

        {/* Contact info bottom */}
        <div className="p-4 border-t border-brand-beige bg-brand-ivory/60 text-xs text-brand-text space-y-2.5">
          <div className="flex items-center gap-2">
            <Phone className="w-3.5 h-3.5 text-brand-burgundy" />
            <span className="font-medium">{BUSINESS_CONFIG.phoneDisplay}</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-3.5 h-3.5 text-brand-burgundy" />
            <span>{BUSINESS_CONFIG.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-brand-burgundy" />
            <span>{BUSINESS_CONFIG.openingHours.timing}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-brand-burgundy" />
            <span>Kallakurichi, Tamil Nadu</span>
          </div>
        </div>

      </div>
    </div>
  );
}
