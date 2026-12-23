import React, { useState } from "react"
import { Menu, MenuItem } from "@mui/material"
import { Globe, Check } from "lucide-react"
import { useTranslation } from "react-i18next"
import { LANGUAGES } from "@utils/localization"

export default function LanguageSelector({ light }: { light?: boolean }) {
  const { i18n } = useTranslation()
  const [anchor, setAnchor] = useState<null | HTMLElement>(null)
  const current = LANGUAGES.find((l) => i18n.language?.startsWith(l.code)) || LANGUAGES[0]
  return (
    <>
      <button
        type="button"
        onClick={(e) => setAnchor(e.currentTarget)}
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border-0 bg-transparent px-2 py-2 text-sm sm:px-3 font-semibold transition ${light ? "text-white hover:bg-white/10" : "text-fg hover:bg-surface-3"}`}
        aria-label="Language"
      >
        <Globe size={16} className="hidden sm:block" /> {current.short}
      </button>
      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)} disableScrollLock>
        {LANGUAGES.map((l) => (
          <MenuItem key={l.code} onClick={() => { i18n.changeLanguage(l.code); setAnchor(null) }} sx={{ minWidth: 160, gap: 1.5 }}>
            <span className="w-8 text-xs font-bold text-subtle">{l.short}</span>
            <span className="flex-1">{l.label}</span>
            {current.code === l.code && <Check size={16} className="text-brand-500" />}
          </MenuItem>
        ))}
      </Menu>
    </>
  )
}
