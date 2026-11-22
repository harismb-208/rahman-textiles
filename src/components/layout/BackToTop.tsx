"use client";

import React, { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function BackToTop() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label={t.backToTop}
      className="fixed bottom-6 left-6 z-40 w-11 h-11 rounded-full bg-brand-dark/80 hover:bg-brand-nav text-white border border-brand-gold/40 flex items-center justify-center shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110 active:scale-95"
    >
      <ChevronUp className="w-5 h-5 text-brand-goldLight" />
    </button>
  );
}
