import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          nav: "#501D2A",            // Primary Deep Burgundy
          burgundy: "#501D2A",       // Deep Burgundy
          burgundySec: "#682B3A",    // Secondary Burgundy
          burgundyDark: "#3E141F",   // Dark Burgundy for active/pressed
          gold: "#C5A46D",           // Champagne Gold Accent
          goldLight: "#D9BE8E",      // Soft Champagne Highlight
          goldDark: "#A68650",       // Deep Champagne Gold
          goldMuted: "#DFCA9B",      // Muted Gold
          ivory: "#F7F2E8",          // Warm Ivory - Primary Background
          beige: "#E9DFCF",          // Soft Beige
          cream: "#F7F2E8",
          creamWarm: "#F7F2E8",
          dark: "#1A1716",           // Deep Charcoal
          darkFooter: "#141211",     // Near Black
          text: "#292321",           // Dark Text
          textMuted: "#635B58",      // Subdued Charcoal
          borderGold: "#C5A46D",     // Champagne Gold Border
          surfaceGrey: "#F7F2E8",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        gold: "0 4px 20px -2px rgba(197, 164, 109, 0.25)",
        goldGlow: "0 0 15px rgba(197, 164, 109, 0.35)",
        luxury: "0 10px 30px -5px rgba(41, 35, 33, 0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
