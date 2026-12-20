import React, { createContext, useCallback, useContext, useEffect, useState } from "react"

export type ColorMode = "light" | "dark"
const KEY = "theme"
const Ctx = createContext<{ mode: ColorMode; toggle: () => void }>({ mode: "light", toggle: () => undefined })

// Initial mode = saved choice, else the OS setting. public/index.html applies the
// same rule before React loads, so there is no light flash in dark mode.
function initial(): ColorMode {
  const saved = typeof localStorage !== "undefined" ? localStorage.getItem(KEY) : null
  if (saved === "light" || saved === "dark") return saved
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

export function ColorModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ColorMode>(initial)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", mode === "dark")
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", mode === "dark" ? "#06111E" : "#07182B")
  }, [mode])

  // Follow the OS while the visitor has not chosen explicitly.
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-color-scheme: dark)")
    const onChange = (e: MediaQueryListEvent) => { if (!localStorage.getItem(KEY)) setMode(e.matches ? "dark" : "light") }
    mq?.addEventListener?.("change", onChange)
    return () => mq?.removeEventListener?.("change", onChange)
  }, [])

  const toggle = useCallback(() => setMode((m) => {
    const next = m === "dark" ? "light" : "dark"
    localStorage.setItem(KEY, next)
    return next
  }), [])

  return <Ctx.Provider value={{ mode, toggle }}>{children}</Ctx.Provider>
}

export const useColorMode = () => useContext(Ctx)
