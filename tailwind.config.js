/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0A10",
        muted: "#B4BCCB",
        electric: "#4C9DFF",
        glint: "#5EDCF7",
        metal: { bronze: "#E9A878", silver: "#D9E0EC", gold: "#F2CF6B" },
      },
      fontFamily: {
        display: ["Anton", "Impact", "Haettenschweiler", "Arial Narrow Bold", "sans-serif"],
        sans: ["Manrope Variable", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
