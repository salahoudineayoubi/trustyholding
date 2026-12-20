import React from "react"
import { Moon, Sun } from "lucide-react"
import { useTranslation } from "react-i18next"
import { useColorMode } from "@theme/color_mode"

export default function ThemeToggle({ light }: { light?: boolean }) {
  const { mode, toggle } = useColorMode()
  const { t } = useTranslation()
  const label = mode === "dark" ? t("theme.light") : t("theme.dark")
  return (
    <button type="button" onClick={toggle} aria-label={label} title={label}
      className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent transition ${light ? "text-white hover:bg-white/10" : "text-fg hover:bg-surface-3"}`}>
      {mode === "dark" ? <Sun size={19} strokeWidth={1.8} /> : <Moon size={19} strokeWidth={1.8} />}
    </button>
  )
}
