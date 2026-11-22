"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { MobileMenu } from "./MobileMenu";

export function Navigation() {
  const { lang, setLang, t } = useLanguage();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const productCategories = [
    { name: t.categories.sarees, href: "#sarees-section" },
    { name: t.categories.womens, href: "#category-grid" },
    { name: t.categories.mens, href: "#category-grid" },
    { name: t.categories.wedding, href: "#category-grid" },
    { name: t.categories.kids, href: "#category-grid" },
    { name: t.categories.fabrics, href: "#category-grid" },
  ];

  return (
    <>
      <nav className="w-full bg-[#A90020] text-white shadow-md sticky top-0 z-40 border-b border-[#8E001A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-12">
          
          {/* Mobile hamburger */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setMobileOpen(true)}
              className="p-1.5 rounded text-white hover:bg-[#8E001A] transition-colors"
              aria-label="Open mobile navigation"
            >
              <Menu className="w-6 h-6" />
            </button>
            <span className="ml-3 text-xs font-semibold tracking-wider uppercase text-brand-goldLight">
              Rahman Textiles
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-2 text-[13px] font-semibold tracking-wide">
            
            <Link
              href="/"
              className="px-3 py-1.5 rounded transition-colors hover:bg-[#8E001A] hover:text-brand-goldLight"
            >
              {t.nav.home}
            </Link>

            {/* Products with Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                className="flex items-center gap-1 px-3 py-1.5 rounded transition-colors hover:bg-[#8E001A] hover:text-brand-goldLight focus:outline-none"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                <span>{t.nav.products}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 mt-0.5 w-64 bg-white text-brand-text rounded-md shadow-2xl py-2 z-50 border border-brand-gold/30 animate-fadeIn">
                  {productCategories.map((cat, idx) => (
                    <a
                      key={idx}
                      href={cat.href}
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2 text-xs font-medium hover:bg-brand-creamWarm hover:text-brand-nav transition-colors"
                    >
                      {cat.name}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#retail-wholesale"
              className="px-3 py-1.5 rounded transition-colors hover:bg-[#8E001A] hover:text-brand-goldLight"
            >
              {t.nav.retailWholesale}
            </a>

            <a
              href="#testimonials"
              className="px-3 py-1.5 rounded transition-colors hover:bg-[#8E001A] hover:text-brand-goldLight"
            >
              {t.nav.testimonials}
            </a>

            <a
              href="#store-locator"
              className="px-3 py-1.5 rounded transition-colors hover:bg-[#8E001A] hover:text-brand-goldLight"
            >
              {t.nav.storeLocator}
            </a>

            <a
              href="#about-us"
              className="px-3 py-1.5 rounded transition-colors hover:bg-[#8E001A] hover:text-brand-goldLight"
            >
              {t.nav.aboutUs}
            </a>

            <a
              href="#contact-us"
              className="px-3 py-1.5 rounded transition-colors hover:bg-[#8E001A] hover:text-brand-goldLight"
            >
              {t.nav.contactUs}
            </a>
          </div>

          {/* Right Side: Language Switcher pill matching reference */}
          <div className="flex items-center">
            <div className="flex items-center border border-white/40 rounded-full px-2.5 py-1 text-xs font-semibold bg-black/15">
              <button
                onClick={() => setLang("en")}
                className={`transition-colors px-1.5 rounded ${
                  lang === "en" ? "text-brand-goldLight font-bold" : "text-white/80 hover:text-white"
                }`}
                title="Switch to English"
              >
                EN
              </button>
              <span className="text-white/40 px-1">|</span>
              <button
                onClick={() => setLang("ta")}
                className={`transition-colors px-1.5 rounded ${
                  lang === "ta" ? "text-brand-goldLight font-bold" : "text-white/80 hover:text-white"
                }`}
                title="தமிழுக்கு மாறுங்கள்"
              >
                தமிழ்
              </button>
            </div>
          </div>

        </div>
      </nav>

      {/* Mobile Drawer */}
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
