/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ["'Bebas Neue'", "sans-serif"],
        sans:    ["'DM Sans'", "sans-serif"],
        mono:    ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        accent: {
          DEFAULT: "#FF3D00",
          light:   "#FF6B35",
          dark:    "#CC3100",
        },
        dark: {
          900: "#090909",
          800: "#0d0d0d",
          700: "#111111",
          600: "#1a1a1a",
          500: "#222222",
        }
      },
      animation: {
        "fade-up":   "fadeUp 0.6s ease forwards",
        "scan":      "scan 3s linear infinite",
        "pulse-dot": "pulseDot 2s ease infinite",
      },
      keyframes: {
        fadeUp:   { from: { opacity: 0, transform: "translateY(28px)" }, to: { opacity: 1, transform: "translateY(0)" } },
        scan:     { "0%": { top: "0%" }, "100%": { top: "100%" } },
        pulseDot: { "0%,100%": { boxShadow: "0 0 0 0 rgba(255,61,0,0.4)" }, "50%": { boxShadow: "0 0 0 8px rgba(255,61,0,0)" } },
      },
    },
  },
  plugins: [],
}