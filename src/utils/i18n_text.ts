import { useTranslation } from "react-i18next"

export type I18n = { en?: string | null; fr?: string | null; tr?: string | null; ar?: string | null } | null | undefined

// Picks the visitor's language, falls back to English, then to any filled language.
export function pickText(value: I18n, lang: string): string {
  if (!value) return ""
  const l = (lang || "en").slice(0, 2) as keyof NonNullable<I18n>
  return (value[l] || value.en || value.fr || value.tr || value.ar || "") as string
}

export function useLocalized() {
  const { i18n } = useTranslation()
  return (value: I18n) => pickText(value, i18n.language)
}
