import React, { Suspense, useMemo } from "react"
import { RouterProvider } from "react-router-dom"
import CssBaseline from "@mui/material/CssBaseline"
import { ThemeProvider } from "@mui/material/styles"
import { DirectionProvider, useDirection } from "@theme/direction"
import { buildTheme } from "@theme/theme"
import router from "@navigations/router"

function Themed() {
  const direction = useDirection()
  const theme = useMemo(() => buildTheme(direction), [direction])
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
      <DirectionProvider>
        <Themed />
      </DirectionProvider>
    </Suspense>
  )
}
