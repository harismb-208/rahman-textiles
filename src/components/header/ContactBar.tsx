"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, Clock, Facebook, Instagram, Youtube, Twitter } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { useLanguage } from "@/context/LanguageContext";

export function ContactBar() {
  const { lang, t } = useLanguage();

  return (
    <div className="w-full bg-cream-pattern border-b border-brand-gold/25 py-2.5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Left Side: Phone & Email */}
        <div className="hidden lg:flex items-center gap-6 text-brand-text">
          {/* Phone */}
          <a
            href={`tel:${BUSINESS_CONFIG.phone}`}
            className="flex items-center gap-3 group transition-colors hover:text-brand-nav"
          >
            <div className="w-8 h-8 rounded-full bg-brand-gold/15 flex items-center justify-center text-brand-nav group-hover:bg-brand-nav group-hover:text-white transition-all">
              <Phone className="w-4 h-4" />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold tracking-wide">{BUSINESS_CONFIG.phoneDisplay}</p>
              <p className="text-[11px] text-gray-500">{t.callUs}</p>
            </div>
          </a>

          {/* Email */}
          <a
            href={`mailto:${BUSINESS_CONFIG.email}`}
            className="flex items-center gap-3 group transition-colors hover:text-brand-nav"
          >
            <div className="w-8 h-8 rounded-full bg-brand-gold/15 flex items-center justify-center text-brand-nav group-hover:bg-brand-nav group-hover:text-white transition-all">
              <Mail className="w-4 h-4" />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold tracking-wide">{BUSINESS_CONFIG.email}</p>
              <p className="text-[11px] text-gray-500">{t.leaveMessage}</p>
            </div>
          </a>
        </div>

        {/* Center: Brand Logo */}
        <div className="flex flex-col items-center justify-center py-1">
          <Link href="/" className="group flex flex-col items-center">
            <div className="relative w-44 sm:w-56 h-14 sm:h-16 transition-transform group-hover:scale-[1.02]">
              <Image
                src="/images/logo/rahman-logo-transparent.png"
                alt="Rahman Textiles Kallakurichi"
                fill
                priority
                className="object-contain"
              />
            </div>
          </Link>
        </div>

        {/* Right Side: Timings & Social */}
        <div className="hidden lg:flex items-center gap-6 text-brand-text">
          {/* Hours */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-gold/15 flex items-center justify-center text-brand-nav">
              <Clock className="w-4 h-4" />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold tracking-wide">
                {lang === "ta"
                  ? `${BUSINESS_CONFIG.openingHours.daysTa}: ${BUSINESS_CONFIG.openingHours.timingTa}`
                  : `${BUSINESS_CONFIG.openingHours.days}: ${BUSINESS_CONFIG.openingHours.timing}`}
              </p>
              <p className="text-[11px] text-gray-500">{t.openingHours}</p>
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
                className="w-7 h-7 rounded-full bg-brand-gold/15 flex items-center justify-center text-brand-text hover:bg-brand-nav hover:text-white transition-all"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href={BUSINESS_CONFIG.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-7 h-7 rounded-full bg-brand-gold/15 flex items-center justify-center text-brand-text hover:bg-brand-nav hover:text-white transition-all"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href={BUSINESS_CONFIG.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-7 h-7 rounded-full bg-brand-gold/15 flex items-center justify-center text-brand-text hover:bg-brand-nav hover:text-white transition-all"
              >
                <Youtube className="w-3.5 h-3.5" />
              </a>
              <a
                href={BUSINESS_CONFIG.socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X Twitter"
                className="w-7 h-7 rounded-full bg-brand-gold/15 flex items-center justify-center text-brand-text hover:bg-brand-nav hover:text-white transition-all"
              >
                <Twitter className="w-3.5 h-3.5" />
              </a>
            </div>
            <span className="text-[11px] text-gray-500 mt-0.5">{t.socialLinks}</span>
          </div>
        </div>

      </div>
    </div>
  );
}
