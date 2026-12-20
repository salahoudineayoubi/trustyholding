import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE, SEO_LANGS, OG_LOCALES, localizedUrl } from "@constants/seo"

type Crumb = { name: string; path: string }
type Props = { title?: string; description?: string; image?: string; type?: "website" | "article"; jsonLd?: object | object[]; breadcrumbs?: Crumb[]; noindex?: boolean }

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el) }
  el.setAttribute("content", content)
}

function setLink(rel: string, href: string, hreflang?: string) {
  const sel = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`
  let el = document.head.querySelector<HTMLLinkElement>(sel)
  if (!el) { el = document.createElement("link"); el.rel = rel; if (hreflang) el.hreflang = hreflang; document.head.appendChild(el) }
  el.href = href
}

// Per-page head management (title, description, canonical, hreflang, Open Graph,
// Twitter, JSON-LD). The build step writes the same tags into static HTML.
export default function Seo({ title, description, image, type = "website", jsonLd, breadcrumbs, noindex }: Props) {
  const { pathname } = useLocation()
  const { i18n, t } = useTranslation()
  const lang = (i18n.language || "en").slice(0, 2)

  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — ${t("seo.defaultTitle")}`
    const desc = description || t("seo.defaultDescription")
    const url = localizedUrl(pathname, lang)
    const img = image || DEFAULT_OG_IMAGE

    document.title = fullTitle
    setMeta("name", "description", desc)
    setMeta("name", "robots", noindex ? "noindex, follow" : "index, follow, max-image-preview:large")
    setLink("canonical", url)
    SEO_LANGS.forEach((l) => setLink("alternate", localizedUrl(pathname, l), l))
    setLink("alternate", localizedUrl(pathname, "en"), "x-default")

    setMeta("property", "og:type", type)
    setMeta("property", "og:site_name", SITE_NAME)
    setMeta("property", "og:title", fullTitle)
    setMeta("property", "og:description", desc)
    setMeta("property", "og:url", url)
    setMeta("property", "og:image", img)
    setMeta("property", "og:locale", OG_LOCALES[lang] || "en_US")
    setMeta("name", "twitter:card", "summary_large_image")
    setMeta("name", "twitter:title", fullTitle)
    setMeta("name", "twitter:description", desc)
    setMeta("name", "twitter:image", img)

    const graph: object[] = []
    if (breadcrumbs?.length) {
      graph.push({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE_URL}${c.path}` }))
      })
    }
    if (jsonLd) graph.push(...(Array.isArray(jsonLd) ? jsonLd : [jsonLd]))
    let script = document.getElementById("page-jsonld") as HTMLScriptElement | null
    if (!script) { script = document.createElement("script"); script.type = "application/ld+json"; script.id = "page-jsonld"; document.head.appendChild(script) }
    script.textContent = graph.length ? JSON.stringify(graph) : "[]"
  }, [title, description, image, type, jsonLd, breadcrumbs, noindex, pathname, lang, t])

  return null
}
