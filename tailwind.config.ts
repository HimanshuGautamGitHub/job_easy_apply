import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "oklch(98% 0 0)",
        surface: "oklch(100% 0 0)",
        foreground: "oklch(18% 0 0)",
        muted: "oklch(48% 0 0)",
        border: "oklch(92% 0 0)",
        accent: "oklch(68% 0.21 250)",
        success: "oklch(65% 0.18 150)",
        warn: "oklch(70% 0.15 60)",
        danger: "oklch(60% 0.20 25)",
      },
      fontFamily: {
        display: ['"Inter"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        base: "clamp(1rem, 0.92rem + 0.4vw, 1.125rem)",
      },
      borderRadius: {
        DEFAULT: "8px",
        lg: "12px",
        xl: "16px",
      },
      boxShadow: {
        sm: "0 2px 4px rgba(0,0,0,0.04)",
        DEFAULT: "0 4px 12px rgba(0,0,0,0.05)",
        lg: "0 20px 40px rgba(0,0,0,0.05)",
      },
      spacing: {
        section: "clamp(4rem, 3rem + 5vw, 10rem)",
      },
      transitionDuration: {
        fast: "150ms",
        normal: "300ms",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
} satisfies Config;
