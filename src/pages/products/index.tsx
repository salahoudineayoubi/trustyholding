import React from "react"
import { Link, Navigate, useParams } from "react-router-dom"
import { useTranslation } from "react-i18next"
import PageHero from "@components/common/page_hero"
import Reveal from "@components/common/reveal"
import SmartImage from "@components/common/smart_image"
import WhatsAppButton from "@components/common/whatsapp_button"
import CtaBand from "@components/common/cta_band"
import { CATEGORIES, PRODUCTS, type Product, type Category } from "@constants/content"
import { useLocalized } from "@utils/i18n_text"
import Seo from "@components/seo"
import { SITE_URL } from "@constants/seo"
import type { PhotoSlot } from "@constants/media"

function findCategory(slug?: string): { parent: Category | null; cat: Category } | null {
  for (const c of CATEGORIES) {
    if (c.slug === slug) return { parent: null, cat: c }
    const child = c.children.find((x) => x.slug === slug)
    if (child) return { parent: c, cat: { ...child, children: [] } }
  }
  return null
}

function ProductCard({ p }: { p: Product }) {
  const { t } = useTranslation()
  const L = useLocalized()
  const name = L(p.name)
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-line/70 bg-surface transition hover:shadow-[0_30px_60px_-30px_rgba(7,24,43,.35)]">
      <div className="relative h-56 overflow-hidden">
        <SmartImage slot={`category.${p.category}`} alt={name} width={480} aspect={0.6} className="h-full w-full transition duration-700 group-hover:scale-105" />
        {p.featured && <span className="absolute start-4 top-4 rounded-full bg-surface/95 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent">{t("products.featured")}</span>}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="m-0 font-display text-lg font-semibold text-fg">{name}</h3>
        <p className="mb-4 mt-2 flex-1 leading-relaxed text-muted">{L(p.summary)}</p>
        <div className="mb-5 flex flex-wrap gap-2 text-xs font-semibold text-muted">
          <span className="rounded-full bg-surface-2 px-3 py-1">🇹🇷 {t("products.origin")}</span>
          {p.moq && <span className="rounded-full bg-surface-2 px-3 py-1">MOQ · {p.moq}</span>}
        </div>
        <WhatsAppButton size="md" message={t("whatsapp.product", { product: name })} label={t("cta.askPrice")} className="w-full" />
      </div>
    </article>
  )
}

export default function ProductsPage() {
  const { category } = useParams()
  const { t } = useTranslation()
  const L = useLocalized()
  const found = category ? findCategory(category) : null
  if (category && !found) return <Navigate to="/products" replace />

  const slugs = found ? [found.cat.slug, ...found.cat.children.map((c) => c.slug)] : null
  const products = slugs ? PRODUCTS.filter((p) => slugs.includes(p.category)) : PRODUCTS
  const title = found ? L(found.cat.name) : t("products.title")
  const heroSlot = (found ? `category.${found.cat.slug}` : "category.furniture") as PhotoSlot

  const chip = (active: boolean) => `whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${active ? "bg-ink-800 text-white dark:bg-brand-600" : "bg-surface text-fg hover:bg-surface-3"}`

  return (
    <>
      <Seo title={title} description={found?.cat.description ? L(found.cat.description) : t("products.subtitle")}
        breadcrumbs={[{ name: t("nav.home"), path: "/" }, { name: t("nav.products"), path: "/products" }, ...(found ? [{ name: title, path: `/products/${found.cat.slug}` }] : [])]}
        jsonLd={{ "@context": "https://schema.org", "@type": "ItemList", name: title, itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Product", name: L(p.name), description: L(p.summary), countryOfOrigin: "TR", brand: { "@type": "Organization", name: "Trusty Holding" }, url: `${SITE_URL}/products/${p.category}` } })) }} />
      <PageHero imageSlot={heroSlot} eyebrow={t("nav.products")} title={title} subtitle={found?.cat.description ? L(found.cat.description) : t("products.subtitle")}
        crumbs={[{ label: t("nav.home"), to: "/" }, { label: t("nav.products"), to: found ? "/products" : undefined }, ...(found?.parent ? [{ label: L(found.parent.name), to: `/products/${found.parent.slug}` }] : []), ...(found ? [{ label: title }] : [])]}>
        <WhatsAppButton message={t("whatsapp.sourcing")} label={t("cta.sourcing")} />
      </PageHero>

      <section className="bg-surface-2 py-6">
        <div className="container-site flex gap-2 overflow-x-auto pb-1">
          <Link to="/products" className={chip(!found)}>{t("products.all")}</Link>
          {CATEGORIES.map((c) => <Link key={c.slug} to={`/products/${c.slug}`} className={chip(found?.cat.slug === c.slug || found?.parent?.slug === c.slug)}>{L(c.name)}</Link>)}
        </div>
      </section>

      {found && !found.parent && found.cat.children.length > 0 && (
        <section className="pt-16">
          <div className="container-site grid grid-cols-2 gap-4 md:grid-cols-4">
            {found.cat.children.map((c) => (
              <Link key={c.slug} to={`/products/${c.slug}`} className="group relative block h-40 overflow-hidden rounded-2xl">
                <SmartImage slot={`category.${c.slug}`} alt={L(c.name)} width={320} aspect={0.5} className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 to-transparent" />
                <span className="absolute bottom-4 start-4 font-display font-semibold text-white">{L(c.name)}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="py-16 md:py-24">
        <div className="container-site grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => <Reveal key={p.slug} delay={(i % 3) * 0.07}><ProductCard p={p} /></Reveal>)}
        </div>
        <p className="container-site mt-12 text-center text-muted">{t("products.more")}</p>
      </section>
      <CtaBand title={t("products.cta.title")} text={t("products.cta.text")} message={t("whatsapp.sourcing")} />
    </>
  )
}
