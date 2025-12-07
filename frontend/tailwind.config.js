/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        creamy: "#F8F6F1",
        softcard: "#FDFCF9",
        accent: "#4A3AFF",
        accentHover: "#392BCC",
        textPrimary: "#1A1A1A",
        textSecondary: "#6B6B6B",
        borderLight: "#E7E4DC",
      },
    },
  },
  plugins: [],
};
