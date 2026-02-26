/** @type {import('tailwindcss').Config} */
export default {
  content: ["./*.html", "./script.js"],

  theme: {
    container: {
      center: true,
      padding: "1rem",
    },
    extend: {
      colors: {
        primary: "#1a1a2e",
        secondary: "#c9a961",
        accent: "#16213e",
        light: "#f5f5f5",
      },
      fontFamily: {
        arabic: ["Cairo", "Tajawal", "sans-serif"],
      },
    },
  },
  plugins: [],
};
