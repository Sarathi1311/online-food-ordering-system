/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#FF5722",
        primaryDark: "#E64A19",
        secondary: "#2B2B2B",
      },
    },
  },
  plugins: [],
};
