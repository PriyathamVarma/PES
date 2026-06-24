import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./shared/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1a472a",
          hover: "#0f2d1a",
          light: "#2d6a4f",
          foreground: "#ffffff",
        },
        accent: {
          purple: "#6d28d9",
          "purple-light": "#ede9fe",
          orange: "#c2410c",
          "orange-light": "#fff7ed",
          teal: "#0d9488",
          "teal-light": "#f0fdfa",
          green: "#15803d",
          "green-light": "#f0fdf4",
          blue: "#1d4ed8",
          "blue-light": "#eff6ff",
        },
        surface: {
          DEFAULT: "#f8faf5",
          card: "#ffffff",
          dark: "#1a472a",
        },
        border: {
          DEFAULT: "#d1e8d9",
          focus: "#4ade80",
        },
        foreground: {
          heading: "#0f2d1a",
          body: "#374151",
          muted: "#6b7280",
        },
        status: {
          warning: "#b45309",
          "warning-surface": "#fffbeb",
          info: "#1d4ed8",
          "info-surface": "#eff6ff",
          success: "#15803d",
          "success-surface": "#f0fdf4",
          danger: "#b91c1c",
          "danger-surface": "#fef2f2",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.5s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
