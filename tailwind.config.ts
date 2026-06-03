import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0B1F3A",
          50: "#eef2f7",
          100: "#d3dded",
          200: "#a7bbdb",
          300: "#7b99c9",
          400: "#4f77b7",
          500: "#2f568f",
          600: "#1f3d68",
          700: "#162d4d",
          800: "#0B1F3A",
          900: "#071326",
        },
        accent: {
          DEFAULT: "#FF7A00",
          50: "#fff3e6",
          100: "#ffe0bf",
          200: "#ffc180",
          300: "#ffa340",
          400: "#FF7A00",
          500: "#e66e00",
          600: "#cc6200",
          700: "#a34e00",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 24px -6px rgba(11, 31, 58, 0.12)",
      },
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.5s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
