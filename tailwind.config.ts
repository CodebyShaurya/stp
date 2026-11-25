import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F1F6FC",
        brand: { DEFAULT: "#3B8FE0", dark: "#0B5CAB", deep: "#0A4C94" },
        ink: "#0B0B0F",
        chip: "#D9F26B",
      },
      fontFamily: { sans: ["var(--font-inter)", "system-ui", "sans-serif"] },
      borderRadius: { card: "24px", hero: "28px" },
    },
  },
  plugins: [],
};
export default config;
