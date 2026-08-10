import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#060913",
        sidebar: "rgba(10,14,26,0.6)",
        card: "rgba(18,23,41,0.4)",
        "card-hover": "rgba(26,33,58,0.6)",
        primary: "#f3f4f6",
        secondary: "#9ca3af",
        muted: "#6b7280",
        accent: "hsl(263, 90%, 65%)",
        "accent-glow": "rgba(139, 92, 246, 0.4)",
        green: "hsl(150, 84%, 48%)",
        "green-glow": "rgba(16, 185, 129, 0.35)",
        yellow: "hsl(38, 92%, 58%)",
        "yellow-glow": "rgba(245, 158, 11, 0.35)",
        red: "hsl(350, 89%, 60%)",
        "red-glow": "rgba(239, 68, 68, 0.35)",
      },
      fontFamily: {
        primary: ["var(--font-inter)", "Inter", "sans-serif"],
        display: ["var(--font-outfit)", "Outfit", "sans-serif"],
      },
      borderRadius: {
        lg: "16px",
        md: "10px",
        sm: "6px",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(0, 0, 0, 0.45)",
        inset: "inset 0 1px 1px rgba(255, 255, 255, 0.05)",
      },
      keyframes: {
        floatGlow1: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(80px, -40px) scale(1.15)" },
        },
        floatGlow2: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(-60px, 50px) scale(0.92)" },
        },
        floatGlow3: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(40px, 30px) scale(1.1)" },
        },
        spin: {
          to: { transform: "rotate(360deg)" },
        },
        zoomIn: {
          from: { opacity: "0", transform: "scale(0.95) translateY(12px)" },
          to: { opacity: "1", transform: "scale(1) translateY(0)" },
        },
        pulseIcon: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.45" },
        },
      },
      animation: {
        "float-1": "floatGlow1 14s ease-in-out infinite",
        "float-2": "floatGlow2 17s ease-in-out infinite",
        "float-3": "floatGlow3 12s ease-in-out infinite",
        spin: "spin 0.8s linear infinite",
        "zoom-in": "zoomIn 0.22s ease-out",
        "pulse-icon": "pulseIcon 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;