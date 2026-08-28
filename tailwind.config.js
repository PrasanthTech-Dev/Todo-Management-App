/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14161A",
        canvas: "#F5F6F8",
        surface: "#FFFFFF",
        line: "#E4E6EA",
        accent: {
          50: "#EEF0FF",
          100: "#E0E3FF",
          400: "#7B74F0",
          500: "#5B4FEF",
          600: "#4A3FDB",
          700: "#3B32B0",
        },
        done: {
          bg: "#ECFDF5",
          text: "#047857",
          dot: "#10B981",
        },
        pending: {
          bg: "#FFFBEB",
          text: "#B45309",
          dot: "#F59E0B",
        },
        danger: {
          50: "#FFF1F2",
          500: "#E11D48",
          600: "#C81E44",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(20,22,26,0.04), 0 1px 1px rgba(20,22,26,0.03)",
        pop: "0 8px 24px rgba(20,22,26,0.10)",
      },
    },
  },
  plugins: [],
};
