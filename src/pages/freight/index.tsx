import React from "react"
import { useTranslation } from "react-i18next"
import { Ship, Plane, Truck, Layers, FileCheck2, ShieldCheck, Warehouse, Anchor } from "lucide-react"
import PageHero from "@components/common/page_hero"
import SectionHeading from "@components/common/section_heading"
import Reveal from "@components/common/reveal"
import SmartImage from "@components/common/smart_image"
import BackgroundMedia from "@components/common/background_media"
import WhatsAppButton from "@components/common/whatsapp_button"
import CtaBand from "@components/common/cta_band"
import Seo from "@components/seo"
import { SITE_URL } from "@constants/seo"

export default function FreightPage() {
  const { t } = useTranslation()
  const modes = [
    { key: "SEA", Icon: Ship, slot: "freight.sea" },
    { key: "AIR", Icon: Plane, slot: "freight.air" },
    { key: "ROAD", Icon: Truck, slot: "freight.road" },
    { key: "MULTIMODAL", Icon: Layers, slot: "freight.containers" }
  ]
  const extras = [
    { key: "customs", Icon: FileCheck2 },
    { key: "sealing", Icon: ShieldCheck },
    { key: "warehouse", Icon: Warehouse },
    { key: "ports", Icon: Anchor }
  ]
  const ports = ["Istanbul (Ambarlı)", "Mersin", "İzmir", "Gemlik", "Istanbul Airport (IST)", "Kapıkule (Road)"]

  return (
    <>
      <Seo title={t("freight.title")} description={t("freight.subtitle")} breadcrumbs={[{ name: t("nav.home"), path: "/" }, { name: t("nav.freight"), path: "/freight-forwarding" }]}
        jsonLd={{ "@context": "https://schema.org", "@type": "Service", serviceType: "Freight forwarding", name: t("freight.title"), description: t("freight.subtitle"), provider: { "@id": `${SITE_URL}/#organization` }, areaServed: ["Africa", "Europe", "Middle East"], url: `${SITE_URL}/freight-forwarding` }} />
      <PageHero videoSlot="freight" eyebrow={t("nav.services")} title={t("freight.title")} subtitle={t("freight.subtitle")}
        crumbs={[{ label: t("nav.home"), to: "/" }, { label: t("nav.freight") }]}>
        <WhatsAppButton message={t("whatsapp.freight")} label={t("cta.freightQuote")} />
      </PageHero>

      <section className="py-24 md:py-32">
        <div className="container-site">
          <SectionHeading eyebrow={t("freight.modes.eyebrow")} title={t("freight.modes.title")} />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {modes.map(({ key, Icon, slot }, i) => (
              <Reveal key={key} delay={(i % 2) * 0.1}>
                <article className="group h-full overflow-hidden rounded-[28px] border border-slate-200/70 bg-white transition hover:shadow-[0_30px_60px_-30px_rgba(7,24,43,.35)]">
                  <div className="relative h-64 overflow-hidden">
                    <SmartImage slot={slot} alt={t(`freight.modes.${key}`)} width={640} aspect={0.5} className="h-full w-full transition duration-700 group-hover:scale-105" />
                    <span className="absolute start-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-lg"><Icon size={22} /></span>
                  </div>
                  <div className="p-7 md:p-8">
                    <h3 className="m-0 font-display text-2xl font-semibold text-ink-800">{t(`freight.modes.${key}`)}</h3>
                    <p className="mt-3 leading-relaxed text-slate-600">{t(`freight.details.${key}`)}</p>
                    <WhatsAppButton size="md" variant="dark" message={t("whatsapp.freightMode", { mode: t(`freight.modes.${key}`) })} label={t("cta.quoteThis")} className="mt-3" />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden py-24 text-white md:py-32">
        <BackgroundMedia videoSlot="road" overlay="left" />
        <div className="container-site grid gap-14 lg:grid-cols-2">
          <SectionHeading light eyebrow={t("freight.extras.eyebrow")} title={t("freight.extras.title")} intro={t("freight.extras.intro")} />
          <div className="grid gap-4 sm:grid-cols-2">
            {extras.map(({ key, Icon }, i) => (
              <Reveal key={key} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-md">
                  <Icon size={24} className="text-brand-300" strokeWidth={1.6} />
                  <h3 className="mb-2 mt-4 font-display text-lg font-semibold">{t(`freight.extras.${key}.title`)}</h3>
                  <p className="m-0 text-sm leading-relaxed text-white/70">{t(`freight.extras.${key}.text`)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-28">
        <div className="container-site">
          <SectionHeading align="center" eyebrow={t("freight.ports.eyebrow")} title={t("freight.ports.title")} />
          <Reveal className="mt-12 flex flex-wrap justify-center gap-3">
            {ports.map((p) => <span key={p} className="rounded-full border border-slate-200 bg-white px-5 py-2.5 font-medium text-ink-800">{p}</span>)}
          </Reveal>
        </div>
      </section>
      <CtaBand title={t("freight.cta.title")} message={t("whatsapp.freight")} />
    </>
  )
}
