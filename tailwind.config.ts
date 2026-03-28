import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#FAF9F7",
        surface: "#F1EFE8",
        border: "#B4B2A9",
        text: "#2C2C2A",
        muted: "#888780",
        accent: "#D85A30",
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "sans-serif"],
        serif: ["var(--font-dm-serif)", "serif"],
      },
      borderRadius: {
        sm: "8px",
        md: "14px",
        lg: "20px",
        pill: "9999px",
      },
      boxShadow: {
        card: "0 1px 3px rgba(44,44,42,0.06), 0 4px 16px rgba(44,44,42,0.04)",
      },
    },
  },
  plugins: [],
};
export default config;
