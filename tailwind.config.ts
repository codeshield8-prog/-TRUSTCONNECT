import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: "#5014B8",
          "purple-light": "#6B2FD6",
          "purple-dark": "#3A0E86",
          orange: "#FF7900",
          "orange-light": "#FF9838",
          dark: "#171126",
          "dark-soft": "#231A3A",
          light: "#F8F7FC",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #5014B8 0%, #FF7900 100%)",
        "brand-gradient-soft":
          "linear-gradient(135deg, rgba(80,20,184,0.08) 0%, rgba(255,121,0,0.08) 100%)",
      },
      boxShadow: {
        card: "0 10px 40px -12px rgba(80, 20, 184, 0.18)",
        "card-hover": "0 24px 60px -16px rgba(80, 20, 184, 0.28)",
        glow: "0 0 60px -12px rgba(255, 121, 0, 0.45)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
        float: "float 6s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2s ease-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
