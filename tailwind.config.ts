import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f7f3",
          100: "#daeee3",
          200: "#b4dcc6",
          300: "#84c2a3",
          400: "#52a47c",
          500: "#3a8c64",
          600: "#2d6e4e",
          700: "#24573d",
          800: "#1d4730",
          900: "#143322",
          950: "#0c2116",
        },
        forest: {
          700: "#2D4A38",
          800: "#243D2E",
          900: "#1A2E22",
        },
        cream: {
          50: "#FDFAF3",
          100: "#F5F0E4",
          200: "#EDE8D0",
          300: "#E0D9BC",
          400: "#CECA9A",
          500: "#B8B078",
        },
        gold: {
          50: "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
        },
        surface: {
          DEFAULT: "#FDFAF3",
          secondary: "#F5F0E4",
          dark: "#0f1a13",
          "dark-secondary": "#172212",
          "dark-card": "#1e2e1a",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-brand":
          "linear-gradient(135deg, #2D4A38 0%, #3a8c64 100%)",
        "gradient-hero":
          "linear-gradient(135deg, #FDFAF3 0%, #F5F0E4 40%, #EDE8D0 100%)",
        "gradient-card":
          "linear-gradient(135deg, rgba(45,74,56,0.08) 0%, rgba(58,140,100,0.08) 100%)",
        "gradient-dark":
          "linear-gradient(135deg, #0f1a13 0%, #172212 50%, #1e2e1a 100%)",
        "glow-brand":
          "radial-gradient(circle at center, rgba(45,74,56,0.15) 0%, transparent 70%)",
        "glow-green":
          "radial-gradient(circle at center, rgba(58,140,100,0.15) 0%, transparent 70%)",
      },
      boxShadow: {
        brand: "0 4px 24px rgba(45, 74, 56, 0.25)",
        "brand-lg": "0 8px 40px rgba(45, 74, 56, 0.35)",
        glass: "0 4px 24px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255,255,255,0.6)",
        "glass-dark": "0 4px 24px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
        glow: "0 0 20px rgba(45, 74, 56, 0.4)",
        "glow-lg": "0 0 40px rgba(45, 74, 56, 0.5)",
        premium: "0 20px 60px rgba(0,0,0,0.10), 0 4px 16px rgba(45,74,56,0.12)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.6s ease-out",
        "slide-in-right": "slideInRight 0.5s ease-out",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        "spin-slow": "spin 8s linear infinite",
        gradient: "gradient 6s ease infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(24px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(45,74,56,0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(45,74,56,0.6)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        gradient: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
    require("@tailwindcss/forms"),
  ],
};

export default config;
