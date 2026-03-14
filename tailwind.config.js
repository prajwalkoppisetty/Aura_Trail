/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#111827",
        accent: "#22C55E",
        secondary: "#0EA5E9",
        background: "#F9FAFB",
        text: "#111827",
      },
      fontFamily: {
        sans: ['Inter', 'Satoshi', 'Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
