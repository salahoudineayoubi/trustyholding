import { createTheme } from "@mui/material/styles"

export const COLORS = {
  ink: "#07182B",
  ink800: "#0B2440",
  ink700: "#123358",
  brand: "#1FA5C8",
  brandDark: "#1689A8",
  sand: "#F6F3EE",
  gold: "#C9A45C",
  muted: "#5B6B7F"
}

export function buildTheme(direction: "ltr" | "rtl", mode: "light" | "dark" = "light") {
  const dark = mode === "dark"
  return createTheme({
    direction,
    palette: {
      mode,
      primary: { main: COLORS.brand, dark: COLORS.brandDark, contrastText: "#fff" },
      secondary: { main: COLORS.ink, contrastText: "#fff" },
      text: dark ? { primary: "#E6EEF6", secondary: "#A3B3C5" } : { primary: COLORS.ink800, secondary: COLORS.muted },
      background: dark ? { default: "#06111E", paper: "#0E1F33" } : { default: "#fff", paper: "#fff" },
      divider: dark ? "rgba(255,255,255,.08)" : "rgba(7,24,43,.08)"
    },
    shape: { borderRadius: 14 },
    typography: {
      fontFamily: direction === "rtl" ? '"Noto Kufi Arabic", Inter, sans-serif' : 'Inter, system-ui, sans-serif',
      h1: { fontFamily: "Sora, 'Noto Kufi Arabic', sans-serif", fontWeight: 700, letterSpacing: "-0.03em" },
      h2: { fontFamily: "Sora, 'Noto Kufi Arabic', sans-serif", fontWeight: 700, letterSpacing: "-0.025em" },
      h3: { fontFamily: "Sora, 'Noto Kufi Arabic', sans-serif", fontWeight: 600, letterSpacing: "-0.02em" },
      h4: { fontFamily: "Sora, 'Noto Kufi Arabic', sans-serif", fontWeight: 600 },
      h5: { fontFamily: "Sora, 'Noto Kufi Arabic', sans-serif", fontWeight: 600 },
      h6: { fontFamily: "Sora, 'Noto Kufi Arabic', sans-serif", fontWeight: 600 },
      button: { textTransform: "none", fontWeight: 600, letterSpacing: 0 }
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { borderRadius: 999, paddingInline: 22, paddingBlock: 10 },
          sizeLarge: { paddingInline: 28, paddingBlock: 13, fontSize: 16 }
        }
      },
      MuiTextField: { defaultProps: { variant: "outlined", fullWidth: true } },
      MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 12, background: dark ? "#0E1F33" : "#fff" } } },
      MuiPaper: { styleOverrides: { root: { backgroundImage: "none" }, rounded: { borderRadius: 18 } } },
      MuiChip: { styleOverrides: { root: { fontWeight: 600 } } }
    }
  })
}
