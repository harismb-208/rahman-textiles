"use client";

import React from "react";
import { Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function EnquiryTab() {
  const { t } = useLanguage();

  return (
    <aside aria-label="Quick enquiry side tab" className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden md:block">
      <a
        href="#quick-enquiry"
        className="flex items-center gap-2 bg-[#8E001A] text-white py-3 px-2 rounded-l-md shadow-2xl hover:bg-[#A90020] transition-colors group cursor-pointer border-l-2 border-t-2 border-b-2 border-brand-gold/60"
        style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
        aria-label="Enquiry Now"
      >
        <Mail className="w-4 h-4 text-brand-goldLight group-hover:scale-110 transition-transform rotate-90" />
        <span className="text-xs font-bold tracking-wider uppercase">
          {t.enquiryNow}
        </span>
      </a>
    </aside>
  );
}
