import React from "react"
import { useTranslation } from "react-i18next"
import { Target, Eye, Gem } from "lucide-react"
import PageHero from "@components/common/page_hero"
import SectionHeading from "@components/common/section_heading"
import Reveal from "@components/common/reveal"
import SmartImage from "@components/common/smart_image"
import CtaBand from "@components/common/cta_band"
import { STATS } from "@constants/content"
import { useLocalized } from "@utils/i18n_text"
import Seo from "@components/seo"
import { ORGANIZATION_LD, SITE_URL } from "@constants/seo"

export default function AboutPage() {
  const { t } = useTranslation()
  const L = useLocalized()
  const pillars = [{ key: "mission", Icon: Target }, { key: "vision", Icon: Eye }, { key: "values", Icon: Gem }]
  return (
    <>
      <Seo title={t("nav.about")} description={t("about.subtitle")} breadcrumbs={[{ name: t("nav.home"), path: "/" }, { name: t("nav.about"), path: "/about" }]}
        jsonLd={{ "@context": "https://schema.org", "@type": "AboutPage", url: `${SITE_URL}/about`, about: ORGANIZATION_LD }} />
      <PageHero imageSlot="about.city" eyebrow={t("nav.about")} title={t("about.title")} subtitle={t("about.subtitle")}
        crumbs={[{ label: t("nav.home"), to: "/" }, { label: t("nav.about") }]} />

      <section className="py-24 md:py-32">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow={t("about.story.eyebrow")} title={t("about.story.title")} />
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">{t("about.story.p1")}</p>
              <p className="text-lg leading-relaxed text-slate-600">{t("about.story.p2")}</p>
            </Reveal>
          </div>
          <Reveal className="grid grid-cols-2 gap-4">
            <SmartImage slot="about.handshake" alt="" width={360} aspect={1.3} className="h-full w-full rounded-3xl" />
            <SmartImage slot="freight.port" alt="" width={360} aspect={1.3} className="mt-12 h-full w-full rounded-3xl" />
          </Reveal>
        </div>
      </section>

      <section className="bg-ink-900 py-20 text-white">
        <div className="container-site grid grid-cols-2 gap-8 md:grid-cols-4">
          {STATS.map((s) => (
            <Reveal key={s.value}>
              <div className="font-display text-5xl font-bold text-brand-300">{s.value}</div>
              <p className="mb-0 mt-2 text-white/70">{L(s.label)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-site">
          <SectionHeading align="center" eyebrow={t("about.pillars.eyebrow")} title={t("about.pillars.title")} />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {pillars.map(({ key, Icon }, i) => (
              <Reveal key={key} delay={i * 0.1}>
                <div className="h-full rounded-[28px] bg-sand p-8 md:p-10">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink-800 text-white"><Icon size={24} strokeWidth={1.6} /></span>
                  <h3 className="mb-3 mt-7 font-display text-2xl font-semibold text-ink-800">{t(`about.pillars.${key}.title`)}</h3>
                  <p className="m-0 leading-relaxed text-slate-600">{t(`about.pillars.${key}.text`)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
