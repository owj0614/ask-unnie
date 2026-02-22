const path = require("path");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    path.join(__dirname, "pages/**/*.{js,ts,jsx,tsx,mdx}"),
    path.join(__dirname, "components/**/*.{js,ts,jsx,tsx,mdx}"),
    path.join(__dirname, "app/**/*.{js,ts,jsx,tsx,mdx}"),
    path.join(__dirname, "data/**/*.{js,ts}"),
  ],
  theme: {
    extend: {
      colors: {
        peach: {
          50: "#FFF5F2",
          100: "#FFE8E0",
          200: "#FFCAB8",
          300: "#FFAB94",
          400: "#FF8F74",
          500: "#FF7356",
          600: "#E85C3F",
        },
        cream: {
          50: "#FFFCFA",
          100: "#FFF8F4",
          200: "#FFF0E8",
          300: "#FFE4D6",
          400: "#FFD4C0",
        },
        rose: {
          soft: "#F9B8C8",
          muted: "#C87890",
          deep: "#9E4D6A",
        },
        warm: {
          brown: "#3D2B1F",
          muted: "#9E7B72",
          border: "#FFD4C2",
        },
      },
      fontFamily: {
        sans: ["Nunito", "Noto Sans KR", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #FFF8F4 0%, #FFE8E0 50%, #FFF0E8 100%)",
        "card-gradient":
          "linear-gradient(135deg, #FFE8E0 0%, #FFD4C0 100%)",
        "peach-gradient":
          "linear-gradient(135deg, #FF9A8B 0%, #FF6B9D 100%)",
      },
      boxShadow: {
        card: "0 4px 20px rgba(255, 143, 116, 0.15)",
        "card-hover": "0 8px 32px rgba(255, 143, 116, 0.25)",
        search: "0 4px 24px rgba(255, 143, 116, 0.2)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};
