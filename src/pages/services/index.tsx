import React from "react"
import { Link, Navigate, useParams } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { ArrowRight, Check } from "lucide-react"
import PageHero from "@components/common/page_hero"
import Reveal from "@components/common/reveal"
import SmartImage from "@components/common/smart_image"
import DynamicIcon from "@components/common/dynamic_icon"
import WhatsAppButton from "@components/common/whatsapp_button"
import CtaBand from "@components/common/cta_band"
import { DIVISIONS } from "@constants/content"
import { useLocalized } from "@utils/i18n_text"
import Seo from "@components/seo"
import { SITE_URL } from "@constants/seo"
import type { PhotoSlot } from "@constants/media"

export default function ServicePage() {
  const { slug } = useParams()
  const { t } = useTranslation()
  const L = useLocalized()
  const d = DIVISIONS.find((x) => x.slug === slug)
  if (!d) return <Navigate to="/" replace />
  if (d.slug === "freight-forwarding") return <Navigate to="/freight-forwarding" replace />
  const title = L(d.title)
  const msg = t("whatsapp.service", { service: title })
  const others = DIVISIONS.filter((x) => x.slug !== d.slug)

  return (
    <>
      <Seo title={title} description={L(d.summary)} breadcrumbs={[{ name: t("nav.home"), path: "/" }, { name: title, path: `/services/${d.slug}` }]}
        jsonLd={{ "@context": "https://schema.org", "@type": "Service", name: title, description: L(d.summary), provider: { "@id": `${SITE_URL}/#organization` }, url: `${SITE_URL}/services/${d.slug}` }} />
      <PageHero eyebrow={t("nav.services")} title={title} subtitle={L(d.tagline)} imageSlot={`division.${d.slug}` as PhotoSlot}
        crumbs={[{ label: t("nav.home"), to: "/" }, { label: t("nav.services") }, { label: title }]}>
        <WhatsAppButton message={msg} />
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600"><DynamicIcon name={d.icon} size={26} /></span>
            <p className="mt-8 text-balance font-display text-2xl font-medium leading-snug text-ink-800 md:text-[32px]">{L(d.summary)}</p>
            {d.highlights.length > 0 && (
              <div className="mt-12 grid gap-5 sm:grid-cols-2">
                {d.highlights.map((h, i) => (
                  <div key={i} className="rounded-3xl border border-slate-200/80 bg-white p-6 transition hover:border-brand-300 hover:shadow-[0_20px_40px_-24px_rgba(7,24,43,.25)]">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 text-white"><Check size={18} /></span>
                    <h3 className="mb-2 mt-4 font-display text-lg font-semibold text-ink-800">{L(h.title)}</h3>
                    <p className="m-0 leading-relaxed text-slate-600">{L(h.text)}</p>
                  </div>
                ))}
              </div>
            )}
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="sticky top-28 overflow-hidden rounded-[28px] bg-ink-800 text-white">
              <SmartImage slot={`division.${d.slug}`} alt={title} width={520} aspect={0.62} className="h-56 w-full" />
              <div className="p-8">
                <h3 className="m-0 font-display text-2xl font-semibold">{t("service.aside.title")}</h3>
                <p className="mt-3 text-white/70">{t("service.aside.text")}</p>
                <WhatsAppButton message={msg} className="mt-4 w-full" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand py-20 md:py-28">
        <div className="container-site">
          <h2 className="m-0 font-display text-3xl font-bold text-ink-800">{t("service.others")}</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => (
              <Link key={o.slug} to={o.slug === "freight-forwarding" ? "/freight-forwarding" : `/services/${o.slug}`}
                className="group rounded-3xl bg-white p-6 transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(7,24,43,.3)]">
                <DynamicIcon name={o.icon} size={24} className="text-brand-600" />
                <h3 className="mb-0 mt-5 font-display text-base font-semibold text-ink-800">{L(o.title)}</h3>
                <ArrowRight size={18} className="mt-4 text-slate-400 transition group-hover:translate-x-1 group-hover:text-brand-600 rtl:rotate-180" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <div className="pt-24 md:pt-32"><CtaBand message={msg} /></div>
    </>
  )
}
