"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";

export function FloatingWhatsApp() {
  return (
    <aside aria-label="WhatsApp quick chat" className="fixed bottom-6 right-6 z-40 group">
      <a
        href={`https://wa.me/${BUSINESS_CONFIG.whatsapp}?text=Hello%20Rahman%20Textiles,%20I%20am%20enquiring%20about%20your%20textile%20collections`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Rahman Textiles on WhatsApp"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300"
      >
        {/* Pulsing ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-35 animate-ping pointer-events-none" />
        <MessageCircle className="w-7 h-7 fill-white" />
      </a>

      {/* Tooltip on hover */}
      <span className="absolute right-16 top-1/2 -translate-y-1/2 hidden group-hover:flex items-center px-3 py-1.5 rounded-lg bg-brand-dark/95 text-white text-xs font-semibold whitespace-nowrap shadow-xl pointer-events-none border border-brand-gold/30">
        Chat with us on WhatsApp
      </span>
    </aside>
  );
}
