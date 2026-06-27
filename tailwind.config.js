/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./constants/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
  extend: {
    colors: {
      gray: {
        25: "#FCFCFD",
        200: "#EAECF0",
        300: "#D0D5DD",
        500: "#667085",
        600: "#475467",
        700: "#344054",
        900: "#101828",
      },
      blue: {
        25: "#F5FAFF",
        100: "#D1E9FF",
        500: "#2E90FA",
        600: "#1570EF",
        700: "#175CD3",
        900: "#194185",
      },
    },
  },
},
  plugins: [require("tailwindcss-animate")],
}