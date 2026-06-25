import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Paleta Leven
        teal: {
          DEFAULT: "#0E4A47",
          50:  "#E8F0EF",
          100: "#C7DCDA",
          200: "#92BAB6",
          300: "#5D9792",
          400: "#2E726D",
          500: "#0E4A47",
          600: "#0B3D3A",
          700: "#08302E",
          800: "#062423",
          900: "#031716"
        },
        cream: {
          DEFAULT: "#E5DDD0",
          50:  "#FBF9F5",
          100: "#F4EFE6",
          200: "#E5DDD0",
          300: "#D2C7B4",
          400: "#BCAE96"
        },
        burnt: {
          DEFAULT: "#C75A21",
          500: "#C75A21",
          600: "#A84717"
        },
        mustard: {
          DEFAULT: "#D89B2A",
          500: "#D89B2A",
          600: "#B8821E"
        }
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "Inter", "Segoe UI", "sans-serif"],
        display: ["ui-sans-serif", "Inter", "Segoe UI", "sans-serif"]
      },
      boxShadow: {
        soft: "0 4px 24px -8px rgba(14,74,71,0.18)"
      }
    }
  },
  plugins: []
};

export default config;
