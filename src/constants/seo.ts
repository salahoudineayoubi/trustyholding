import { CONTACT } from "./contact"
import { CATEGORIES, DIVISIONS } from "./content"

export const SITE_URL = (process.env.REACT_APP_SITE_URL || "https://trustyholding.com").replace(/\/$/, "")
export const SITE_NAME = "Trusty Holding"
export const DEFAULT_OG_IMAGE = "https://images.pexels.com/photos/1117210/pexels-photo-1117210.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=630"
export const SEO_LANGS = ["en", "fr", "tr", "ar"] as const
export const OG_LOCALES: Record<string, string> = { en: "en_US", fr: "fr_FR", tr: "tr_TR", ar: "ar_AR" }

// Language versions are addressed with ?lang=xx (English has none) so each one
// has its own crawlable URL for hreflang.
export function localizedUrl(path: string, lang: string) {
  const clean = path === "/" ? "/" : path.replace(/\/$/, "")
  return `${SITE_URL}${clean}${lang && lang !== "en" ? `?lang=${lang}` : ""}`
}

export const ORGANIZATION_LD = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": `${SITE_URL}/#organization`,
  name: "Trusty Holding",
  alternateName: "Trusty Holding™",
  slogan: "Trust is the key",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: DEFAULT_OG_IMAGE,
  email: CONTACT.email,
  telephone: CONTACT.phone.replace(/\s/g, ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Aksaray Mah. İnkılap Cad. Oto İş Hanı No: 43/1B04, Dükkan 17",
    addressLocality: "Fatih",
    postalCode: "34096",
    addressRegion: "İstanbul",
    addressCountry: "TR"
  },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "19:00" }],
  contactPoint: [{ "@type": "ContactPoint", telephone: `+${CONTACT.whatsapp}`, contactType: "sales", availableLanguage: ["English", "French", "Turkish", "Arabic"] }],
  hasMap: CONTACT.mapUrl,
  legalName: "Trusty İth. İhr. Mühendislik Danışmanlık Ltd. Şti.",
  areaServed: ["Africa", "Europe", "Middle East"],
  knowsAbout: ["Freight forwarding", "International trade", "Export from Türkiye", "Customs clearance", "Sourcing", "ISO certification consulting"],
  sameAs: Object.values(CONTACT.socials)
}

export const ALL_ROUTES = [
  "/", "/freight-forwarding", "/products", "/iso-certification", "/about", "/contact",
  ...DIVISIONS.filter((d) => d.slug !== "freight-forwarding").map((d) => `/services/${d.slug}`),
  ...CATEGORIES.flatMap((c) => [`/products/${c.slug}`, ...c.children.map((x) => `/products/${x.slug}`)])
]
