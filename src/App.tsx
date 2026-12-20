import React, { Suspense, useMemo } from "react"
import { RouterProvider } from "react-router-dom"
import CssBaseline from "@mui/material/CssBaseline"
import { ThemeProvider } from "@mui/material/styles"
import { DirectionProvider, useDirection } from "@theme/direction"
import { buildTheme } from "@theme/theme"
import { ColorModeProvider, useColorMode } from "@theme/color_mode"
import router from "@navigations/router"

function Themed() {
  const direction = useDirection()
  const { mode } = useColorMode()
  const theme = useMemo(() => buildTheme(direction, mode), [direction, mode])
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <RouterProvider router={router} />
    </ThemeProvider>
  )
}

export default function App() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-ink-900" />}>
      <ColorModeProvider>
        <DirectionProvider>
          <Themed />
        </DirectionProvider>
      </ColorModeProvider>
    </Suspense>
  )
}
