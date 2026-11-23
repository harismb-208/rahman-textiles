"use client";

import React from "react";
import { Mail } from "lucide-react";

export function EnquiryTab() {
  return (
    <aside aria-label="Quick enquiry side tab" className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden md:block">
      <a
        href="#quick-enquiry"
        className="flex items-center gap-2 bg-[#501D2A] text-white py-3.5 px-2.5 rounded-l-md shadow-2xl hover:bg-[#682B3A] transition-colors group cursor-pointer border-l-2 border-t-2 border-b-2 border-brand-gold/70"
        style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
        aria-label="Enquiry Now"
      >
        <Mail className="w-4 h-4 text-brand-goldLight group-hover:scale-110 transition-transform rotate-90" />
        <span className="text-xs font-bold tracking-widest uppercase">
          Enquiry Now
        </span>
      </a>
    </aside>
  );
}
