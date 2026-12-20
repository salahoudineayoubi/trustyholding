/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  // MUI owns the base reset (CssBaseline); Tailwind is used for layout utilities.
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#07182B", 900: "#07182B", 800: "#0B2440", 700: "#123358", 600: "#1B4673" },
        brand: { DEFAULT: "#1FA5C8", 50: "#E8F7FB", 100: "#C6EBF5", 300: "#6CCAE2", 500: "#1FA5C8", 600: "#1689A8", 700: "#106B84" },
        sand: { DEFAULT: "#F6F3EE", 100: "#FBFAF7", 200: "#EFEAE1" },
        gold: { DEFAULT: "#C9A45C" }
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
