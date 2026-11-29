"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, MessageCircle } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { MobileMenu } from "./MobileMenu";

export function Navigation() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const productCategories = [
    { name: "Sarees Collection", href: "#sarees-section" },
    { name: "Women's Collections", href: "#category-grid" },
    { name: "Men's Collections", href: "#category-grid" },
    { name: "Kids' Collections", href: "#category-grid" },
    { name: "Fabrics & Dress Materials", href: "#category-grid" },
    { name: "Wedding Collections", href: "#sarees-section" },
  ];

  return (
    <>
      <nav className="w-full bg-brand-burgundy text-white shadow-md sticky top-0 z-40 border-b border-[#3E141F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Mobile view top row */}
          <div className="flex lg:hidden items-center justify-between h-12">
            <button
              onClick={() => setMobileOpen(true)}
              className="p-1.5 rounded text-white hover:bg-brand-burgundySec transition-colors focus:outline-none"
              aria-label="Open mobile navigation"
            >
              <Menu className="w-6 h-6" />
            </button>
            <span className="text-xs font-serif tracking-widest uppercase text-brand-gold font-semibold">
              Rahman Textiles
            </span>
            <a
              href={`https://wa.me/${BUSINESS_CONFIG.whatsapp}?text=Hello%20Rahman%20Textiles,%20I%20am%20contacting%20you%20from%20your%20website`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-[#25D366] hover:text-white transition-colors"
              aria-label="Contact on WhatsApp"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
            </a>
          </div>

          {/* Desktop Navigation: 5 Clean Links + Prominent WhatsApp CTA */}
          <div className="hidden lg:flex items-center justify-between h-13 py-0">
            {/* Centered Navigation Links */}
            <div className="flex-1 flex items-center justify-center space-x-8 xl:space-x-10 text-[13px] font-semibold tracking-wider uppercase text-white">
              
              <Link
                href="/"
                className="py-3.5 transition-colors duration-200 hover:text-brand-gold text-white focus:outline-none"
              >
                HOME
              </Link>

              {/* Collections with Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  className="flex items-center gap-1.5 py-3.5 transition-colors duration-200 hover:text-brand-gold text-white focus:outline-none uppercase font-semibold"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  aria-expanded={dropdownOpen}
                >
                  <span>COLLECTIONS</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      dropdownOpen ? "rotate-180 text-brand-gold" : ""
                    }`}
                  />
                </button>

                {dropdownOpen && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full w-64 bg-white text-brand-text rounded-b-md shadow-2xl py-2 z-50 border-t-2 border-brand-gold border-x border-b border-brand-beige animate-fadeIn">
                    {productCategories.map((cat, idx) => (
                      <a
                        key={idx}
                        href={cat.href}
                        onClick={() => setDropdownOpen(false)}
                        className="block px-5 py-2.5 text-xs font-medium normal-case tracking-normal hover:bg-brand-ivory hover:text-brand-burgundy transition-colors"
                      >
                        {cat.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <a
                href="#about-us"
                className="py-3.5 transition-colors duration-200 hover:text-brand-gold text-white"
              >
                ABOUT
              </a>

              <a
                href="#retail-wholesale"
                className="py-3.5 transition-colors duration-200 hover:text-brand-gold text-white"
              >
                RETAIL & WHOLESALE
              </a>

              <a
                href="#contact-us"
                className="py-3.5 transition-colors duration-200 hover:text-brand-gold text-white"
              >
                CONTACT
              </a>

            </div>

            {/* Prominent WhatsApp CTA on Desktop Navigation */}
            <div className="flex-shrink-0 pl-4">
              <a
                href={`https://wa.me/${BUSINESS_CONFIG.whatsapp}?text=Hello%20Rahman%20Textiles,%20I%20would%20like%20to%20enquire%20about%20your%20collections`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-semibold shadow-md transition-all duration-300 hover:scale-105"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-white" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

        </div>
      </nav>

      {/* Mobile Drawer (5 Clean Links) */}
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
