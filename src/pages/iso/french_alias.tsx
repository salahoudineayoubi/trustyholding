import { useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { ISO_PATH } from "@constants/iso"

// /certification-iso: short French link for ads and social posts. The build writes
// a static page with a French preview there; visitors land on the ISO page in French.
// The query string (utm_…, fbclid, gclid) is kept.
export default function FrenchIsoAlias() {
  const { i18n } = useTranslation()
  const { search, hash } = useLocation()
  const navigate = useNavigate()
  useEffect(() => {
    let active = true
    i18n.changeLanguage("fr").finally(() => { if (active) navigate({ pathname: ISO_PATH, search, hash }, { replace: true }) })
    return () => { active = false }
  }, [i18n, navigate, search, hash])
  return <div className="min-h-screen bg-ink-900" />
}
