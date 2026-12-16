import type { Config } from "tailwindcss";

// Colours are CSS variables (see app/globals.css) so every utility, including
// opacity modifiers like text-ink/70, follows the light or dark scheme.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: token("paper"),
        ink: token("ink"),
        panel: token("panel"),
        brand: { 600: token("accent"), 500: token("accent"), 400: token("accent") },
        clay: token("warm"),
        inv: { DEFAULT: token("inv"), 2: token("inv-2"), fg: token("inv-fg"), accent: token("inv-accent") },
        series: { a: token("series-a"), b: token("series-b") },
      },
      fontFamily: {
        sans: ['"Inter Variable"', "Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
