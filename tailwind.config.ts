import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: {
          DEFAULT: "var(--surface-1)",
          1: "var(--surface-1)",
          2: "var(--surface-2)",
          elevated: "rgba(255, 255, 255, 0.06)",
          border: "var(--border)",
          "border-hover": "var(--border-hover)",
        },
        border: "var(--border)",
        text: {
          DEFAULT: "var(--text)",
          muted: "var(--text-muted)",
          faint: "var(--text-faint)",
        },
        obsidian: {
          DEFAULT: "var(--bg)",
          secondary: "var(--surface-1)",
          card: "var(--surface-2)",
          elevated: "var(--surface-3)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          hover: "var(--accent-hover)",
          press: "var(--accent-press)",
          on: "var(--accent-on)",
          android: "var(--accent)",
          cyan: "var(--accent-cyan)",
          violet: "var(--accent)",
          gold: "#F5C26B",
        },
        brand: {
          DEFAULT: "var(--accent)",
          light: "var(--accent-hover)",
          dark: "var(--accent-press)",
          on: "var(--accent-on)",
        },
        typography: {
          primary: "var(--text)",
          secondary: "var(--text-muted)",
          muted: "var(--text-faint)",
        },
        danger: "var(--danger)",
        success: "var(--success)",
        warning: "var(--warning)",
      },
      fontFamily: {
        serif: ["var(--font-sans)", "Inter", "sans-serif"],
        heading: ["var(--font-display)", "var(--font-sans)", "Inter", "-apple-system", "sans-serif"],
        sans: ["var(--font-sans)", "Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
        devanagari: ["var(--font-devanagari)", "Noto Sans Devanagari", "sans-serif"],
      },
      boxShadow: {
        brass: "0 2px 20px -2px rgba(212, 162, 76, 0.25)",
        floating: "0 20px 40px -15px rgba(0, 0, 0, 0.7)",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
        smooth: "cubic-bezier(0.65, 0, 0.35, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
