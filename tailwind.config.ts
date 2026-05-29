import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: { DEFAULT: "#FAF8F5", 2: "#F3EFE8" },
        ink: "#1A1A1A",
        gold: { DEFAULT: "#C9A87C", deep: "#A6855A" },
        pink: { DEFAULT: "#F5E6E8", 2: "#FBEFF0" },
        rose: "#D4909A",
        body: "#4A4A4A",
        muted: "#8A8A8A",
      },
      fontFamily: {
        display: ["var(--font-display)", "Cormorant Garamond", "Times New Roman", "serif"],
        ui: ["var(--font-ui)", "Jost", "Helvetica Neue", "Arial", "sans-serif"],
        body: ["var(--font-body)", "DM Sans", "Helvetica Neue", "Arial", "sans-serif"],
      },
      borderColor: {
        line: "rgba(0,0,0,0.08)",
        "line-strong": "rgba(0,0,0,0.18)",
      },
      maxWidth: {
        page: "1320px",
      },
    },
  },
  plugins: [],
};

export default config;
