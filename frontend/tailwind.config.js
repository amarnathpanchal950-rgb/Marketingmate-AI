/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Poppins", "Inter", "system-ui", "sans-serif"],
      },
      colors: {
        navy: {
          950: "#050914",
          900: "#070b16",
          800: "#0d1426",
          700: "#141e38",
        },
      },
      boxShadow: {
        glow: "0 0 30px -5px rgba(20, 184, 166, 0.35)",
        "glow-purple": "0 0 35px -5px rgba(139, 92, 246, 0.3)",
      },
    },
  },
  plugins: [],
};
