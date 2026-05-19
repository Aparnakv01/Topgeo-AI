import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#6D5EF9",
          secondary: "#00D4FF",
          accent: "#8B5CF6",
          bg: "#0B1020",
          card: "#111827",
          ink: "#E5E7EB",
          muted: "#9CA3AF"
        }
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif"
        ],
        display: ["Satoshi", "Inter", "sans-serif"]
      },
      backgroundImage: {
        "grad-primary":
          "linear-gradient(135deg, #6D5EF9 0%, #8B5CF6 50%, #00D4FF 100%)",
        "grad-soft":
          "radial-gradient(60% 60% at 50% 0%, rgba(109,94,249,0.25) 0%, rgba(11,16,32,0) 70%)",
        "grad-radial":
          "radial-gradient(ellipse at center, rgba(139,92,246,0.18) 0%, rgba(11,16,32,0) 60%)",
        "grid-fade":
          "linear-gradient(to bottom, transparent, #0B1020 80%)"
      },
      boxShadow: {
        glow: "0 0 60px -10px rgba(109,94,249,0.45)",
        card: "0 10px 40px -10px rgba(0,0,0,0.4)",
        ring: "0 0 0 1px rgba(255,255,255,0.06)"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" }
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.8s ease-out both",
        "gradient-shift": "gradient-shift 12s ease infinite",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
