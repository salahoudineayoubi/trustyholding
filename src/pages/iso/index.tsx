import React, { useMemo } from "react"
import { useTranslation } from "react-i18next"
import { Award, Leaf, HardHat, Wheat, LockKeyhole, Gavel, Handshake, Globe2, Building2, Factory, Truck, Stethoscope, ServerCog, Store, ArrowDown, ChevronDown } from "lucide-react"
import PageHero from "@components/common/page_hero"
import SectionHeading from "@components/common/section_heading"
import Reveal from "@components/common/reveal"
import SmartImage from "@components/common/smart_image"
import WhatsAppButton, { WhatsAppIcon } from "@components/common/whatsapp_button"
import CtaBand from "@components/common/cta_band"
import Seo from "@components/seo"
import { whatsappLink } from "@constants/contact"
import { ISO_FAQ, ISO_MORE, ISO_PATH, ISO_SECTORS, ISO_STANDARDS } from "@constants/iso"
import { photo, pexelsUrl } from "@constants/media"
import { SITE_URL } from "@constants/seo"
import IsoRequestForm from "./request_form"

const STANDARD_ICONS = { "9001": Award, "14001": Leaf, "45001": HardHat, "22000": Wheat, "27001": LockKeyhole }
const SECTOR_ICONS = { construction: Building2, industry: Factory, logistics: Truck, health: Stethoscope, it: ServerCog, services: Store }
const BENEFITS = [{ key: "tenders", Icon: Gavel }, { key: "trust", Icon: Handshake }, { key: "world", Icon: Globe2 }]
const OG_IMAGE = `${pexelsUrl(photo("iso.hero").pexels!, 1200)}&h=630`

export default function IsoPage() {
  const { t } = useTranslation()
  const jsonLd = useMemo(() => [
    { "@context": "https://schema.org", "@type": "Service", serviceType: "ISO certification consulting", name: t("iso.nav"), description: t("iso.subtitle"), provider: { "@id": `${SITE_URL}/#organization` }, url: `${SITE_URL}${ISO_PATH}` },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: ISO_FAQ.map((k) => ({ "@type": "Question", name: t(`iso.faq.items.${k}.q`), acceptedAnswer: { "@type": "Answer", text: t(`iso.faq.items.${k}.a`) } })) }
  ], [t])
  const breadcrumbs = useMemo(() => [{ name: t("nav.home"), path: "/" }, { name: t("iso.nav"), path: ISO_PATH }], [t])

  return (
    <>
      <Seo title={t("iso.seoTitle")} description={t("iso.subtitle")} image={OG_IMAGE} breadcrumbs={breadcrumbs} jsonLd={jsonLd} />
      <PageHero imageSlot="iso.hero" imagePosition="55% 50%" eyebrow={t("iso.nav")} title={t("iso.title")} subtitle={t("iso.subtitle")}
        crumbs={[{ label: t("nav.home"), to: "/" }, { label: t("iso.nav") }]}>
        <WhatsAppButton message={t("whatsapp.iso")} label={t("iso.ctaMain")} />
        <a href="#iso-request" className="inline-flex h-14 items-center gap-2 rounded-full border border-white/30 px-7 font-semibold text-white backdrop-blur transition hover:bg-white/10">
          {t("iso.ctaForm")} <ArrowDown size={18} />
        </a>
      </PageHero>

      <section className="border-b border-line/70 bg-surface-2 py-12 md:py-16">
        <div className="container-site grid gap-8 md:grid-cols-3 md:gap-10">
          {BENEFITS.map(({ key, Icon }, i) => (
            <Reveal key={key} delay={i * 0.08} className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-tint text-accent"><Icon size={22} strokeWidth={1.6} /></span>
              <div>
                <h2 className="m-0 font-display text-lg font-semibold text-fg">{t(`iso.benefits.${key}.title`)}</h2>
                <p className="mb-0 mt-1.5 leading-relaxed text-muted">{t(`iso.benefits.${key}.text`)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-site">
          <SectionHeading eyebrow={t("iso.standards.eyebrow")} title={t("iso.standards.title")} intro={t("iso.standards.intro")} />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ISO_STANDARDS.map(({ key, code }, i) => {
              const Icon = STANDARD_ICONS[key]
              return (
                <Reveal key={key} delay={(i % 3) * 0.08}>
                  <article className="flex h-full flex-col rounded-[28px] border border-line/80 bg-surface p-7 transition hover:border-brand-300 hover:shadow-[0_30px_60px_-30px_rgba(7,24,43,.35)]">
                    <div className="flex items-center justify-between gap-3">
                      <span dir="ltr" className="font-display text-2xl font-bold tracking-tight text-fg">{code}</span>
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-tint text-accent"><Icon size={22} strokeWidth={1.6} /></span>
                    </div>
                    <h3 className="mb-0 mt-5 font-display text-lg font-semibold text-accent">{t(`iso.standards.items.${key}.title`)}</h3>
                    <p className="mb-6 mt-2 leading-relaxed text-muted">{t(`iso.standards.items.${key}.text`)}</p>
                    <a href={whatsappLink(t("whatsapp.isoStandard", { standard: code }))} target="_blank" rel="noopener noreferrer" aria-label={`${t("iso.cardCta")} — ${code}`}
                      className="mt-auto inline-flex items-center gap-2 self-start py-1 font-semibold text-fg transition hover:text-accent">
                      <span className="text-[#25D366]"><WhatsAppIcon size={19} /></span> {t("iso.cardCta")}
                    </a>
                  </article>
                </Reveal>
              )
            })}
            <Reveal delay={0.16}>
              <div className="flex h-full flex-col rounded-[28px] bg-ink-800 p-7 text-white">
                <h3 className="m-0 font-display text-xl font-semibold">{t("iso.standards.moreTitle")}</h3>
                <ul className="mb-5 mt-4 list-none space-y-2 p-0 text-[15px]">
                  {ISO_MORE.map(({ key, code }) => (
                    <li key={key} className="flex flex-wrap gap-x-2"><b dir="ltr" className="font-semibold">{code}</b> <span className="text-white/70">{t(`iso.standards.more.${key}`)}</span></li>
                  ))}
                </ul>
                <p className="mb-0 mt-auto text-sm leading-relaxed text-white/70">{t("iso.standards.moreText")}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-surface-2 py-20 md:py-28">
        <div className="container-site">
          <SectionHeading eyebrow={t("iso.sectors.eyebrow")} title={t("iso.sectors.title")} intro={t("iso.sectors.intro")} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ISO_SECTORS.map(({ key, codes }, i) => {
              const Icon = SECTOR_ICONS[key]
              return (
                <Reveal key={key} delay={(i % 3) * 0.06}>
                  <div className="flex h-full gap-4 rounded-3xl bg-surface p-6">
                    <Icon size={26} strokeWidth={1.6} className="mt-0.5 shrink-0 text-accent" />
                    <div>
                      <h3 className="m-0 font-display text-lg font-semibold text-fg">{t(`iso.sectors.items.${key}`)}</h3>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {codes.map((c) => <span key={c} dir="ltr" className="whitespace-nowrap rounded-full border border-line px-3 py-1 text-sm font-medium text-muted">{c}</span>)}
                      </div>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow={t("iso.process.eyebrow")} title={t("iso.process.title")} intro={t("iso.process.intro")} />
            <Reveal className="mt-10 overflow-hidden rounded-[28px]">
              <SmartImage slot="iso.audit" alt={t("iso.process.steps.2.title")} width={620} aspect={0.66} className="w-full" />
            </Reveal>
          </div>
          <ol className="m-0 list-none p-0">
            {["1", "2", "3", "4", "5"].map((k, i) => (
              <li key={k} className="relative flex gap-5 pb-9 last:pb-0">
                {i < 4 && <span aria-hidden="true" className="absolute bottom-0 start-6 top-12 w-px bg-line" />}
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink-800 font-display text-lg font-bold text-white">{k}</span>
                <Reveal delay={i * 0.05} className="pt-2">
                  <h3 className="m-0 font-display text-xl font-semibold text-fg">{t(`iso.process.steps.${k}.title`)}</h3>
                  <p className="mb-0 mt-2 leading-relaxed text-muted">{t(`iso.process.steps.${k}.text`)}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="iso-request" className="bg-ocean scroll-mt-20 py-20 md:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <SectionHeading light eyebrow={t("iso.form.eyebrow")} title={t("iso.form.title")} intro={t("iso.form.text")} />
          <IsoRequestForm />
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeading eyebrow={t("iso.faq.eyebrow")} title={t("iso.faq.title")} /></div>
          <div className="border-t border-line lg:col-span-8">
            {ISO_FAQ.map((k, i) => (
              <details key={k} open={i === 0} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-lg font-semibold text-fg [&::-webkit-details-marker]:hidden">
                  {t(`iso.faq.items.${k}.q`)}
                  <ChevronDown size={20} className="shrink-0 text-accent transition group-open:rotate-180" />
                </summary>
                <p className="mb-6 mt-0 max-w-2xl leading-relaxed text-muted">{t(`iso.faq.items.${k}.a`)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title={t("iso.cta.title")} text={t("iso.cta.text")} message={t("whatsapp.iso")} imageSlot="iso.documents" />
    </>
  )
}
