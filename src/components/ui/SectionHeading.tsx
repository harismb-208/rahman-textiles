import React from "react";

interface SectionHeadingProps {
  tag?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
  dark?: boolean;
}

export function SectionHeading({
  tag,
  title,
  subtitle,
  centered = true,
  className = "",
  dark = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-10 ${centered ? "text-center" : "text-left"} ${className}`}>
      {tag && (
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="w-8 h-[1px] bg-brand-gold"></div>
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-brand-gold">
            {tag}
          </span>
          <div className="w-8 h-[1px] bg-brand-gold"></div>
        </div>
      )}
      <h2
        className={`text-2xl md:text-3xl lg:text-4xl font-serif font-bold tracking-tight ${
          dark ? "text-white" : "text-brand-text"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-2 text-sm md:text-base max-w-2xl mx-auto ${
            dark ? "text-gray-300" : "text-gray-600"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
