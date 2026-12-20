import React from "react"
import { useTranslation } from "react-i18next"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import PageHero from "@components/common/page_hero"
import Reveal from "@components/common/reveal"
import WhatsAppButton, { WhatsAppIcon } from "@components/common/whatsapp_button"
import { CONTACT, whatsappLink } from "@constants/contact"
import Seo from "@components/seo"
import { ORGANIZATION_LD, SITE_URL } from "@constants/seo"

export default function ContactPage() {
  const { t } = useTranslation()
  const cards = [
    { Icon: Phone, label: t("contact.phone"), value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, "")}`, ltr: true },
    { Icon: Mail, label: t("contact.email"), value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { Icon: MapPin, label: t("contact.address"), value: CONTACT.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.mapQuery)}` },
    { Icon: Clock, label: t("contact.hours"), value: CONTACT.hours }
  ]
  return (
    <>
      <Seo title={t("nav.contact")} description={t("contact.subtitle")} breadcrumbs={[{ name: t("nav.home"), path: "/" }, { name: t("nav.contact"), path: "/contact" }]}
        jsonLd={{ "@context": "https://schema.org", "@type": "ContactPage", url: `${SITE_URL}/contact`, mainEntity: ORGANIZATION_LD }} />
      <PageHero imageSlot="about.istanbul" eyebrow={t("nav.contact")} title={t("contact.title")} subtitle={t("contact.subtitle")}
        crumbs={[{ label: t("nav.home"), to: "/" }, { label: t("nav.contact") }]} />

      <section className="py-20 md:py-28">
        <div className="container-site grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <a href={whatsappLink(t("whatsapp.default"))} target="_blank" rel="noopener noreferrer"
              className="group block h-full rounded-[32px] bg-[#075E54] p-9 text-white transition hover:-translate-y-1 md:p-12">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#25D366]"><WhatsAppIcon size={34} /></span>
              <h2 className="mb-3 mt-8 font-display text-3xl font-bold">{t("contact.wa.title")}</h2>
              <p className="text-lg text-white/75">{t("contact.wa.text")}</p>
              <div dir="ltr" className="mt-8 font-display text-3xl font-bold tracking-tight md:text-4xl">{CONTACT.whatsappDisplay}</div>
              <span className="mt-8 inline-flex h-14 items-center rounded-full bg-[#25D366] px-7 font-semibold transition group-hover:bg-[#1ebe5b]">{t("cta.whatsapp")}</span>
            </a>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {cards.map(({ Icon, label, value, href, ltr }, i) => (
              <Reveal key={label} delay={i * 0.06}>
                <div className="h-full rounded-[28px] border border-slate-200/80 p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><Icon size={22} /></span>
                  <div className="mt-5 text-sm font-semibold uppercase tracking-wider text-slate-400">{label}</div>
                  {href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" dir={ltr ? "ltr" : undefined} className="mt-2 block text-lg font-medium text-ink-800 hover:text-brand-600">{value}</a>
                    : <p className="mb-0 mt-2 text-lg font-medium text-ink-800">{value}</p>}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="container-site mt-10">
          <div className="overflow-hidden rounded-[32px] border border-slate-200/80">
            <iframe title="Trusty Holding — Istanbul" className="block h-[420px] w-full border-0 grayscale-[30%]" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${encodeURIComponent(CONTACT.mapQuery)}&z=16&output=embed`} />
          </div>
        </Reveal>
        <div className="container-site mt-14 text-center"><WhatsAppButton /></div>
      </section>
    </>
  )
}
