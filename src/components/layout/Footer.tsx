"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, Clock, MapPin, MessageCircle, Facebook, Instagram, Youtube, Twitter } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark text-white pt-14 pb-8 border-t-2 border-brand-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10 text-left">
          
          {/* Column 1: Logo & Brand Summary */}
          <div className="space-y-4">
            <div className="relative w-48 h-20">
              <Image
                src="/images/logo/rahman-logo.png"
                alt="Rahman Textiles Kallakurichi"
                fill
                className="object-contain"
              />
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Kallakurichi's premier showroom for traditional silk sarees, family collections, wedding attire, and wholesale fabrics sold by the metre.
            </p>
            <p className="text-[11px] text-brand-gold tracking-widest uppercase font-semibold">
              YOUR CLOTHING DESTINATION
            </p>
          </div>

          {/* Column 2: Quick Links (Aligned with Main Navigation) */}
          <div>
            <h4 className="text-sm font-serif font-bold text-brand-goldLight uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              <li>
                <Link href="/" className="hover:text-brand-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <a href="#sarees-section" className="hover:text-brand-gold transition-colors">
                  Collections (Sarees & Fabrics)
                </a>
              </li>
              <li>
                <a href="#about-us" className="hover:text-brand-gold transition-colors">
                  About Rahman Textiles
                </a>
              </li>
              <li>
                <a href="#retail-wholesale" className="hover:text-brand-gold transition-colors">
                  Retail & Wholesale
                </a>
              </li>
              <li>
                <a href="#contact-us" className="hover:text-brand-gold transition-colors">
                  Contact & Location
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Us */}
          <div>
            <h4 className="text-sm font-serif font-bold text-brand-goldLight uppercase tracking-wider mb-4">
              Contact Info
            </h4>
            <div className="space-y-3 text-xs text-gray-300">
              <a
                href={`tel:${BUSINESS_CONFIG.phone}`}
                className="flex items-start gap-2.5 hover:text-brand-gold transition-colors"
              >
                <Phone className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <span>{BUSINESS_CONFIG.phoneDisplay}</span>
              </a>

              <a
                href={`mailto:${BUSINESS_CONFIG.email}`}
                className="flex items-start gap-2.5 hover:text-brand-gold transition-colors"
              >
                <Mail className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <span>{BUSINESS_CONFIG.email}</span>
              </a>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <span>
                  {BUSINESS_CONFIG.openingHours.days}: {BUSINESS_CONFIG.openingHours.timing}
                </span>
              </div>

              {/* Social icons */}
              <div className="pt-2 flex items-center gap-3">
                <a
                  href={BUSINESS_CONFIG.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-brand-burgundy flex items-center justify-center text-gray-300 hover:text-white transition-all"
                  aria-label="Facebook"
                >
                  <Facebook className="w-3.5 h-3.5" />
                </a>
                <a
                  href={BUSINESS_CONFIG.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-brand-burgundy flex items-center justify-center text-gray-300 hover:text-white transition-all"
                  aria-label="Instagram"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
                <a
                  href={BUSINESS_CONFIG.socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-brand-burgundy flex items-center justify-center text-gray-300 hover:text-white transition-all"
                  aria-label="YouTube"
                >
                  <Youtube className="w-3.5 h-3.5" />
                </a>
                <a
                  href={BUSINESS_CONFIG.socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-brand-burgundy flex items-center justify-center text-gray-300 hover:text-white transition-all"
                  aria-label="X Twitter"
                >
                  <Twitter className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Showroom Location & WhatsApp Connect */}
          <div>
            <h4 className="text-sm font-serif font-bold text-brand-goldLight uppercase tracking-wider mb-4">
              Visit & Connect
            </h4>
            <p className="text-xs text-gray-400 mb-4">
              Direct enquiry channel for retail shoppers and wholesale bulk purchasers.
            </p>

            <a
              href={`https://wa.me/${BUSINESS_CONFIG.whatsapp}?text=Hello%20Rahman%20Textiles,%20I%20am%20contacting%20you%20from%20your%20website`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#25D366] text-white font-semibold text-xs shadow-md hover:bg-[#20ba59] transition-all hover:scale-102"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Chat on WhatsApp</span>
            </a>

            <div className="mt-5 text-xs text-gray-400 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <span>Main Road, Kallakurichi, Tamil Nadu – 606202, India</span>
            </div>
          </div>

        </div>

        {/* Bottom Credits & Copyright (Dynamic Year) */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-2">
          <p>© {currentYear} Rahman Textiles. All Rights Reserved.</p>
          <p className="text-brand-gold/80 italic font-serif">Tradition Woven Into Every Choice</p>
        </div>

      </div>
    </footer>
  );
}
