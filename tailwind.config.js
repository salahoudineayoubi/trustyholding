/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  // MUI owns the base reset (CssBaseline); Tailwind is used for layout utilities.
  corePlugins: { preflight: false },
  // Light/dark: the `dark` class on <html> swaps the CSS variables in index.css.
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#07182B", 900: "#07182B", 800: "#0B2440", 700: "#123358", 600: "#1B4673" },
        brand: { DEFAULT: "#1FA5C8", 50: "#E8F7FB", 100: "#C6EBF5", 300: "#6CCAE2", 500: "#1FA5C8", 600: "#1689A8", 700: "#106B84" },
        sand: { DEFAULT: "#F6F3EE", 100: "#FBFAF7", 200: "#EFEAE1" },
        gold: { DEFAULT: "#C9A45C" },
        // Semantic tokens (follow the light/dark mode)
        page: "rgb(var(--c-page) / <alpha-value>)",
        surface: { DEFAULT: "rgb(var(--c-surface) / <alpha-value>)", 2: "rgb(var(--c-surface-2) / <alpha-value>)", 3: "rgb(var(--c-surface-3) / <alpha-value>)" },
        tint: "rgb(var(--c-tint) / <alpha-value>)",
        fg: "rgb(var(--c-fg) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        subtle: "rgb(var(--c-subtle) / <alpha-value>)",
        faint: "rgb(var(--c-faint) / <alpha-value>)",
        line: "rgb(var(--c-line) / <alpha-value>)",
        accent: "rgb(var(--c-accent) / <alpha-value>)"
      },
      fontFamily: {
        display: ["Sora", "Noto Kufi Arabic", "system-ui", "sans-serif"],
        sans: ["Inter", "Noto Kufi Arabic", "system-ui", "sans-serif"]
      },
      maxWidth: { site: "1280px" }
    }
  },
  plugins: []
}
