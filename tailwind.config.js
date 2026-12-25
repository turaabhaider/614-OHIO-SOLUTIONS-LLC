/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#17283C",
        charcoal: "#252B32",
        warmwhite: "#F8F8F5",
        concrete: "#D9DDE0",
        steel: "#657C91",
        bronze: "#B28C62",
      },
      fontFamily: {
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 12px 32px -12px rgba(23, 40, 60, 0.12)",
        card: "0 20px 48px -18px rgba(37, 43, 50, 0.16)",
      },
    },
  },
  plugins: [],
};