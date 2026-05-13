/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#F5E6D3", // Brand Nude
        secondary: "#D4AF37", // Brand Gold
        accent: "#1A1A1A", // Brand Dark
        "brand-gold": "#D4AF37",
        "brand-nude": "#F5E6D3",
        "brand-dark": "#1A1A1A",
        "brand-blush": "#FFE4E1",
        "brand-offwhite": "#FFF7F9",
        light: "#FFFFFF",
      },
      fontFamily: {
        sans: ["Poppins", "Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
