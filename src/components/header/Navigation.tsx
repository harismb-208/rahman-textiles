"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu } from "lucide-react";
import { MobileMenu } from "./MobileMenu";

export function Navigation() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const productCategories = [
    { name: "Sarees Collection", href: "#sarees-section" },
    { name: "Women's Collections", href: "#category-grid" },
    { name: "Men's Collections", href: "#category-grid" },
    { name: "Wedding Collections", href: "#category-grid" },
    { name: "Kids' Collections", href: "#category-grid" },
    { name: "Fabrics & Dress Materials", href: "#category-grid" },
  ];

  return (
    <>
      <nav className="w-full bg-[#501D2A] text-white shadow-md sticky top-0 z-40 border-b border-[#3E141F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Mobile view top row */}
          <div className="flex lg:hidden items-center justify-between h-12">
            <button
              onClick={() => setMobileOpen(true)}
              className="p-1.5 rounded text-white hover:bg-[#682B3A] transition-colors"
              aria-label="Open mobile navigation"
            >
              <Menu className="w-6 h-6" />
            </button>
            <span className="text-xs font-serif tracking-widest uppercase text-brand-gold font-semibold">
              Rahman Textiles
            </span>
            <div className="w-6" /> {/* Spacer for balance */}
          </div>

          {/* Desktop Navigation: Centered Horizontally & Symmetrical */}
          <div className="hidden lg:flex items-center justify-center h-13 py-0">
            <div className="flex items-center justify-center space-x-7 xl:space-x-9 text-[13px] font-semibold tracking-wider uppercase text-white">
              
              <Link
                href="/"
                className="py-3.5 transition-colors duration-200 hover:text-brand-gold text-white focus:outline-none"
              >
                HOME
              </Link>

              {/* Products with Dropdown */}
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
                  <span>PRODUCTS</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${dropdownOpen ? "rotate-180 text-brand-gold" : ""}`} />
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
                href="#retail-wholesale"
                className="py-3.5 transition-colors duration-200 hover:text-brand-gold text-white"
              >
                RETAIL & WHOLESALE
              </a>

              <a
                href="#testimonials"
                className="py-3.5 transition-colors duration-200 hover:text-brand-gold text-white"
              >
                TESTIMONIALS
              </a>

              <a
                href="#store-locator"
                className="py-3.5 transition-colors duration-200 hover:text-brand-gold text-white"
              >
                STORE LOCATOR
              </a>

              <a
                href="#about-us"
                className="py-3.5 transition-colors duration-200 hover:text-brand-gold text-white"
              >
                ABOUT US
              </a>

              <a
                href="#contact-us"
                className="py-3.5 transition-colors duration-200 hover:text-brand-gold text-white"
              >
                CONTACT US
              </a>

            </div>
          </div>

        </div>
      </nav>

      {/* Mobile Drawer (English-Only) */}
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
