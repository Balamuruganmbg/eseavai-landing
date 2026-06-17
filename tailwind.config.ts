import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#070a12",
        bg2: "#0a0f1b",
        panel: "#101728",
        line: "rgba(255,255,255,0.08)",
        ink: "#eaf0fb",
        muted: "#9aa7bd",
        muted2: "#67748d",
        brand: "#3b82f6",
        cyan: "#22d3ee",
        violet: "#8b5cf6",
        saffron: "#f59e0b",
        green: "#10b981",
        pink: "#ec4899",
      },
      fontFamily: {
        sora: ["var(--font-sora)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      maxWidth: {
        container: "1200px",
      },
      keyframes: {
        shine: {
          to: { backgroundPosition: "200% center" },
        },
        marquee: {
          to: { transform: "translateX(-50%)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        shine: "shine 6s linear infinite",
        marquee: "marquee 40s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
