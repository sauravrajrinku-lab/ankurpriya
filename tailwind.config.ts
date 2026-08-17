import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        maroon: {
          DEFAULT: "#8B1A1A",
          dark: "#6A1313",
          light: "#A52424",
          50: "#FDF2F2",
          100: "#FBE5E5",
          800: "#8B1A1A",
          900: "#5C1111",
        },
        gold: {
          DEFAULT: "#D4A017",
          light: "#E8B938",
          dark: "#B3840E",
          50: "#FFFDF0",
          100: "#FFF9C4",
        },
        cream: {
          DEFAULT: "#FDF6EC",
          dark: "#F7E7D0",
          light: "#FFFDF9",
        },
        charcoal: {
          DEFAULT: "#1A1A1A",
          light: "#333333",
          muted: "#666666",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        warm: "0 4px 20px -2px rgba(139, 26, 26, 0.08), 0 2px 6px -1px rgba(212, 160, 23, 0.1)",
        'warm-hover': "0 10px 25px -5px rgba(139, 26, 26, 0.15), 0 8px 10px -6px rgba(212, 160, 23, 0.2)",
        gold: "0 0 15px rgba(212, 160, 23, 0.3)",
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 15px rgba(212, 160, 23, 0.4)' },
          '50%': { boxShadow: '0 0 25px rgba(212, 160, 23, 0.8)' },
        }
      },
      animation: {
        marquee: 'marquee 25s linear infinite',
        'pulse-glow': 'pulseGlow 2s infinite',
      }
    },
  },
  plugins: [],
};
export default config;
