/**
 * Post-build SEO (runs automatically after `npm run build`).
 *
 * The site is a client-side React app. So that crawlers and link previews
 * (WhatsApp, LinkedIn, Facebook…) see the right content WITHOUT running
 * JavaScript, this writes, for every route, build/<route>/index.html with its
 * own <title>, description, canonical, hreflang, Open Graph and JSON-LD, plus
 * a crawlable <noscript> summary with links. Also writes sitemap.xml and robots.txt.
 */
const fs = require("fs")
const path = require("path")

const ROOT = path.join(__dirname, "..")
const BUILD = path.join(ROOT, "build")
const SITE = (process.env.REACT_APP_SITE_URL || "https://trustyholding.com").replace(/\/$/, "")
const LANGS = ["en", "fr", "tr", "ar"]
const content = require(path.join(ROOT, "src/constants/content.json"))
const t = require(path.join(ROOT, "public/locales/en/translate.json"))
const fr = require(path.join(ROOT, "public/locales/fr/translate.json"))
const OG_DEFAULT = "https://images.pexels.com/photos/1117210/pexels-photo-1117210.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=630"
const og = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=630`

// OG images = the slot photos from media.ts (parsed, single source of truth).
const mediaTs = fs.readFileSync(path.join(ROOT, "src/constants/media.ts"), "utf8")
const PHOTO = Object.fromEntries([...mediaTs.matchAll(/"([\w.-]+)": \{ pexels: (\d+)/g)].map(([, s, id]) => [s, og(id)]))

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
const url = (p, lang = "en") => `${SITE}${p}${lang !== "en" ? `?lang=${lang}` : ""}`
const orgRef = { "@id": `${SITE}/#organization` }
const ORG = {
  "@context": "https://schema.org", "@type": ["Organization", "LocalBusiness"], "@id": `${SITE}/#organization`,
  name: "Trusty Holding", slogan: "Trust is the key", url: SITE, logo: `${SITE}/logo.png`, image: OG_DEFAULT,
  email: "entrust@trustyholding.com", telephone: "+905347714987",
  address: { "@type": "PostalAddress", streetAddress: "Aksaray Mah. İnkılap Cad. Oto İş Hanı No: 43/1B04, Dükkan 17", postalCode: "34096", addressLocality: "Fatih", addressRegion: "İstanbul", addressCountry: "TR" },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "19:00" }],
  hasMap: "https://maps.app.goo.gl/HgzeovACKLsUYPZP7", legalName: "Trusty İth. İhr. Mühendislik Danışmanlık Ltd. Şti.",
  areaServed: ["Africa", "Europe", "Middle East"],
  sameAs: ["https://www.linkedin.com/company/trustyholding", "https://www.instagram.com/trustyholding", "https://www.facebook.com/trustyholding", "https://www.youtube.com/channel/UC-9jnPmmNX-8XBn6FDtamfA"]
}
const crumbs = (items) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: items.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE}${p}` }))
})

const isoLd = (x) => [
  crumbs([[x.nav.home, "/"], [x.iso.nav, "/iso-certification"]]),
  { "@context": "https://schema.org", "@type": "Service", serviceType: "ISO certification consulting", name: x.iso.nav, description: x.iso.subtitle, provider: orgRef },
  { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: Object.values(x.iso.faq.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }
]

const routes = [
  { path: "/", title: `Trusty Holding — ${t.seo.defaultTitle}`, description: t.seo.defaultDescription, image: OG_DEFAULT, h1: `${t.home.hero.title1} ${t.home.hero.title2}`,
    ld: [ORG, { "@context": "https://schema.org", "@type": "WebSite", name: "Trusty Holding", url: SITE, inLanguage: LANGS }] },
  { path: "/freight-forwarding", title: `${t.freight.title} | Trusty Holding`, description: t.freight.subtitle, image: PHOTO["freight.sea"], h1: t.freight.title,
    ld: [crumbs([[t.nav.home, "/"], [t.nav.freight, "/freight-forwarding"]]), { "@context": "https://schema.org", "@type": "Service", serviceType: "Freight forwarding", name: t.freight.title, description: t.freight.subtitle, provider: orgRef }] },
  { path: "/products", title: `${t.products.title} | Trusty Holding`, description: t.products.subtitle, image: PHOTO["category.furniture"], h1: t.products.title, ld: [crumbs([[t.nav.home, "/"], [t.nav.products, "/products"]])] },
  { path: "/iso-certification", title: `${t.iso.seoTitle} | Trusty Holding`, description: t.iso.subtitle, image: PHOTO["iso.hero"], h1: t.iso.title, navLabel: t.iso.nav, ld: isoLd(t) },
  { path: "/about", title: `${t.nav.about} | Trusty Holding`, description: t.about.subtitle, image: PHOTO["about.city"], h1: t.about.title, ld: [crumbs([[t.nav.home, "/"], [t.nav.about, "/about"]])] },
  { path: "/contact", title: `${t.nav.contact} | Trusty Holding`, description: t.contact.subtitle, image: PHOTO["about.istanbul"], h1: t.contact.title, ld: [crumbs([[t.nav.home, "/"], [t.nav.contact, "/contact"]])] },
  ...content.divisions.filter((d) => d.slug !== "freight-forwarding").map((d) => ({
    path: `/services/${d.slug}`, title: `${d.title.en} | Trusty Holding`, description: d.summary.en, image: PHOTO[`division.${d.slug}`] || OG_DEFAULT, h1: d.title.en,
    ld: [crumbs([[t.nav.home, "/"], [d.title.en, `/services/${d.slug}`]]), { "@context": "https://schema.org", "@type": "Service", name: d.title.en, description: d.summary.en, provider: orgRef }]
  })),
  ...content.categories.flatMap((c) => [c, ...c.children.map((x) => ({ ...x, parent: c }))]).map((c) => ({
    path: `/products/${c.slug}`, title: `${c.name.en} from Türkiye | Trusty Holding`,
    description: (c.description && c.description.en) || `${c.name.en} sourced from Türkiye's manufacturers and shipped worldwide by Trusty Holding.`,
    image: PHOTO[`category.${c.slug}`] || OG_DEFAULT, h1: c.name.en,
    ld: [crumbs([[t.nav.home, "/"], [t.nav.products, "/products"], ...(c.parent ? [[c.parent.name.en, `/products/${c.parent.slug}`]] : []), [c.name.en, `/products/${c.slug}`]])]
  }))
]

const template = fs.readFileSync(path.join(BUILD, "index.html"), "utf8")
const nav = routes.slice(0, 6).concat(routes.filter((r) => r.path.startsWith("/services/")))
  .map((r) => `<a href="${r.path}">${esc(r.navLabel || r.h1)}</a>`).join(" · ")

function render(r) {
  const head = [
    `<title>${esc(r.title)}</title>`,
    `<meta name="description" content="${esc(r.description)}">`,
    `<meta name="robots" content="index, follow, max-image-preview:large">`,
    `<link rel="canonical" href="${url(r.path)}">`,
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${url(r.path, l)}">`),
    `<link rel="alternate" hreflang="x-default" href="${url(r.path)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="Trusty Holding">`,
    `<meta property="og:title" content="${esc(r.title)}">`,
    `<meta property="og:description" content="${esc(r.description)}">`,
    `<meta property="og:url" content="${url(r.path)}">`,
    `<meta property="og:image" content="${esc(r.image)}">`,
    `<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">`,
    `<meta property="og:locale" content="en_US">`,
    ...["fr_FR", "tr_TR", "ar_AR"].map((l) => `<meta property="og:locale:alternate" content="${l}">`),
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(r.title)}">`,
    `<meta name="twitter:description" content="${esc(r.description)}">`,
    `<meta name="twitter:image" content="${esc(r.image)}">`,
    `<script type="application/ld+json" id="page-jsonld">${JSON.stringify(r.ld || []).replace(/</g, "\\u003c")}</script>`
  ].join("\n    ")
  const noscript = `<noscript><header><a href="/">Trusty Holding</a> · ${nav}</header><main><h1>${esc(r.h1)}</h1><p>${esc(r.description)}</p><p>WhatsApp: <a href="https://wa.me/905347714987">+90 534 771 49 87</a> · <a href="mailto:entrust@trustyholding.com">entrust@trustyholding.com</a> · Fatih, İstanbul, Türkiye</p></main></noscript>`
  return template
    .replace(/<meta name="?x-seo-start"?[^>]*>[\s\S]*?<meta name="?x-seo-end"?[^>]*>/, head)
    .replace(/<noscript>[\s\S]*?<\/noscript>/, noscript)
}

if (!/x-seo-start/.test(template)) throw new Error("build/index.html has no x-seo-start marker")

for (const r of routes) {
  const dir = path.join(BUILD, r.path)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, "index.html"), render(r))
}
// Short French link for ads (/certification-iso): French link preview, not in the
// sitemap. The app then opens /iso-certification in French.
const alias = path.join(BUILD, "certification-iso")
fs.mkdirSync(alias, { recursive: true })
fs.writeFileSync(path.join(alias, "index.html"), render({ path: "/certification-iso", title: `${fr.iso.seoTitle} | Trusty Holding`, description: fr.iso.subtitle, image: PHOTO["iso.hero"], h1: fr.iso.title, ld: isoLd(fr) })
  .replace(/<html lang="?en"?/, '<html lang="fr"')
  .replace(/<link rel="alternate" hreflang=[^>]*>\s*/g, "")
  .replace('og:locale" content="en_US"', 'og:locale" content="fr_FR"').replace('og:locale:alternate" content="fr_FR"', 'og:locale:alternate" content="en_US"'))
// 404 page: same shell, noindex.
fs.writeFileSync(path.join(BUILD, "404.html"), render({ path: "/404", title: "Page not found | Trusty Holding", description: t.seo.defaultDescription, image: OG_DEFAULT, h1: t.notFound.title, ld: [] }).replace("index, follow, max-image-preview:large", "noindex, follow"))

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${routes.map((r) => `  <url>
    <loc>${url(r.path)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.path === "/" ? "weekly" : "monthly"}</changefreq>
    <priority>${r.path === "/" ? "1.0" : r.path.split("/").length > 2 ? "0.7" : "0.9"}</priority>
${LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${esc(url(r.path, l))}"/>`).join("\n")}
    <xhtml:link rel="alternate" hreflang="x-default" href="${url(r.path)}"/>
    <image:image><image:loc>${esc(r.image)}</image:loc></image:image>
  </url>`).join("\n")}
</urlset>
`
fs.writeFileSync(path.join(BUILD, "sitemap.xml"), sitemap)
fs.writeFileSync(path.join(BUILD, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
console.log(`SEO: ${routes.length} static pages, sitemap.xml (${routes.length * LANGS.length} language URLs), robots.txt`)
