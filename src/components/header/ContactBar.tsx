"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, Clock, Facebook, Instagram, Youtube, Twitter } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";

export function ContactBar() {
  return (
    <div className="w-full bg-ivory-pattern border-b border-brand-gold/25 py-3 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left Side: Phone & Email (Desktop) */}
        <div className="hidden lg:flex flex-1 items-center justify-start gap-8 text-brand-text">
          {/* Phone */}
          <a
            href={`tel:${BUSINESS_CONFIG.phone}`}
            className="flex items-center gap-3 group transition-colors hover:text-brand-burgundy"
          >
            <div className="w-9 h-9 rounded-full bg-brand-gold/15 flex items-center justify-center text-brand-burgundy group-hover:bg-brand-burgundy group-hover:text-white transition-all shadow-sm">
              <Phone className="w-4 h-4 text-brand-burgundy group-hover:text-white" />
            </div>
            <div className="text-left">
              <p className="text-[13px] font-bold tracking-wide text-brand-text group-hover:text-brand-burgundy transition-colors">
                {BUSINESS_CONFIG.phoneDisplay}
              </p>
              <p className="text-[11px] text-brand-textMuted font-medium">Call Us Anytime</p>
            </div>
          </a>

          {/* Email */}
          <a
            href={`mailto:${BUSINESS_CONFIG.email}`}
            className="flex items-center gap-3 group transition-colors hover:text-brand-burgundy"
          >
            <div className="w-9 h-9 rounded-full bg-brand-gold/15 flex items-center justify-center text-brand-burgundy group-hover:bg-brand-burgundy group-hover:text-white transition-all shadow-sm">
              <Mail className="w-4 h-4 text-brand-burgundy group-hover:text-white" />
            </div>
            <div className="text-left">
              <p className="text-[13px] font-bold tracking-wide text-brand-text group-hover:text-brand-burgundy transition-colors">
                {BUSINESS_CONFIG.email}
              </p>
              <p className="text-[11px] text-brand-textMuted font-medium">Leave Us a Message</p>
            </div>
          </a>
        </div>

        {/* Center: Brand Logo (Prominent, High-Visibility, Cleanly Centered) */}
        <div className="flex-shrink-0 flex flex-col items-center justify-center mx-auto lg:mx-0">
          <Link href="/" className="group flex flex-col items-center">
            <div className="relative w-[165px] sm:w-[185px] h-[78px] sm:h-[86px] transition-transform duration-300 group-hover:scale-[1.03]">
              <Image
                src="/images/logo/rahman-logo-transparent.png"
                alt="Rahman Textiles Kallakurichi Logo"
                fill
                priority
                className="object-contain drop-shadow-sm"
              />
            </div>
          </Link>
        </div>

        {/* Right Side: Hours & Social (Desktop) */}
        <div className="hidden lg:flex flex-1 items-center justify-end gap-8 text-brand-text">
          {/* Opening Hours */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-brand-gold/15 flex items-center justify-center text-brand-burgundy shadow-sm">
              <Clock className="w-4 h-4 text-brand-burgundy" />
            </div>
            <div className="text-left">
              <p className="text-[13px] font-bold tracking-wide text-brand-text">
                {BUSINESS_CONFIG.openingHours.days}: {BUSINESS_CONFIG.openingHours.timing}
              </p>
              <p className="text-[11px] text-brand-textMuted font-medium">Opening Hours</p>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-2">
              <a
                href={BUSINESS_CONFIG.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-7 h-7 rounded-full bg-brand-gold/15 flex items-center justify-center text-brand-burgundy hover:bg-brand-burgundy hover:text-white transition-all shadow-sm"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href={BUSINESS_CONFIG.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-7 h-7 rounded-full bg-brand-gold/15 flex items-center justify-center text-brand-burgundy hover:bg-brand-burgundy hover:text-white transition-all shadow-sm"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href={BUSINESS_CONFIG.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-7 h-7 rounded-full bg-brand-gold/15 flex items-center justify-center text-brand-burgundy hover:bg-brand-burgundy hover:text-white transition-all shadow-sm"
              >
                <Youtube className="w-3.5 h-3.5" />
              </a>
              <a
                href={BUSINESS_CONFIG.socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X Twitter"
                className="w-7 h-7 rounded-full bg-brand-gold/15 flex items-center justify-center text-brand-burgundy hover:bg-brand-burgundy hover:text-white transition-all shadow-sm"
              >
                <Twitter className="w-3.5 h-3.5" />
              </a>
            </div>
            <span className="text-[11px] text-brand-textMuted font-medium mt-0.5">Social Links</span>
          </div>
        </div>

      </div>
    </div>
  );
}
