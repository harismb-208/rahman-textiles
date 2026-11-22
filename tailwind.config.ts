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
          nav: "#A90020",
          deepRed: "#8E001A",
          darkRed: "#6B0014",
          gold: "#C99A3A",
          goldLight: "#E2B859",
          goldDark: "#9A7321",
          goldMuted: "#DFCA9B",
          cream: "#F8F0D9",
          creamLight: "#FAF5E9",
          creamWarm: "#F9F3E7",
          dark: "#171717",
          darkFooter: "#0F1014",
          text: "#222222",
          textMuted: "#555555",
          borderGold: "#D6B05C",
          surfaceGrey: "#F8F8F8",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        tamil: ["var(--font-noto-tamil)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        gold: "0 4px 20px -2px rgba(201, 154, 58, 0.25)",
        goldGlow: "0 0 15px rgba(201, 154, 58, 0.35)",
        luxury: "0 10px 30px -5px rgba(0, 0, 0, 0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
