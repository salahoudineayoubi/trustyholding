import React, { useEffect, useMemo } from "react"
import { CacheProvider } from "@emotion/react"
import createCache from "@emotion/cache"
import { prefixer } from "stylis"
import rtlPlugin from "stylis-plugin-rtl"
import { useTranslation } from "react-i18next"

const ltrCache = createCache({ key: "mui" })
const rtlCache = createCache({ key: "muirtl", stylisPlugins: [prefixer, rtlPlugin] })

export function useDirection(): "ltr" | "rtl" {
  const { i18n } = useTranslation()
  return (i18n.language || "en").startsWith("ar") ? "rtl" : "ltr"
}

// Arabic is right-to-left: flips the document and MUI styles.
export function DirectionProvider({ children }: { children: React.ReactNode }) {
  const direction = useDirection()
  const { i18n } = useTranslation()
  useEffect(() => {
    document.documentElement.dir = direction
    document.documentElement.lang = (i18n.language || "en").slice(0, 2)
  }, [direction, i18n.language])
  const cache = useMemo(() => (direction === "rtl" ? rtlCache : ltrCache), [direction])
  return <CacheProvider value={cache}>{children}</CacheProvider>
}
