import React from "react"
import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"
import { ArrowRight, Ship, Plane, Truck, ShieldCheck, FileCheck2, Factory, LineChart, MessageCircle, SearchCheck, PackageCheck, Navigation } from "lucide-react"
import BackgroundMedia from "@components/common/background_media"
import SectionHeading from "@components/common/section_heading"
import Reveal from "@components/common/reveal"
import SmartImage from "@components/common/smart_image"
import DynamicIcon from "@components/common/dynamic_icon"
import WhatsAppButton from "@components/common/whatsapp_button"
import CtaBand from "@components/common/cta_band"
import { DIVISIONS, CATEGORIES, STATS } from "@constants/content"
import { useLocalized } from "@utils/i18n_text"
import Seo from "@components/seo"
import { ISO_PATH, ISO_STANDARDS } from "@constants/iso"
import { ORGANIZATION_LD, SITE_URL } from "@constants/seo"

export default function HomePage() {
  const { t } = useTranslation()
  const L = useLocalized()

  const modes = [
    { Icon: Ship, key: "SEA", slot: "freight.sea" },
    { Icon: Plane, key: "AIR", slot: "freight.air" },
    { Icon: Truck, key: "ROAD", slot: "freight.road" }
  ]
  const why = [
    { Icon: FileCheck2, key: "customs" },
    { Icon: ShieldCheck, key: "sealed" },
    { Icon: Factory, key: "industry" },
    { Icon: LineChart, key: "reports" }
  ]
  const steps = [
    { Icon: MessageCircle, key: "1" },
    { Icon: SearchCheck, key: "2" },
    { Icon: PackageCheck, key: "3" },
    { Icon: Navigation, key: "4" }
  ]

  return (
    <>
      <Seo description={t("home.hero.subtitle")} jsonLd={[ORGANIZATION_LD, { "@context": "https://schema.org", "@type": "WebSite", name: "Trusty Holding", url: SITE_URL, inLanguage: ["en", "fr", "tr", "ar"] }]} />
      {/* ---------- HERO ---------- */}
      <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden pb-16 pt-[calc(var(--header-h)+40px)] text-white md:pb-24">
        <BackgroundMedia videoSlot="hero" />
        <div className="container-site">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="max-w-4xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-[#25D366]" /> {t("home.hero.badge")}
            </div>
            <h1 className="m-0 text-balance font-display text-[42px] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-[80px]">
              {t("home.hero.title1")} <span className="bg-gradient-to-r from-brand-300 to-white bg-clip-text text-transparent">{t("home.hero.title2")}</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">{t("home.hero.subtitle")}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <WhatsAppButton />
              <Link to="/services/international-trade" className="inline-flex h-14 items-center gap-2 rounded-full border border-white/30 px-7 font-semibold text-white backdrop-blur transition hover:bg-white/10">
                {t("cta.explore")} <ArrowRight size={18} className="rtl:rotate-180" />
              </Link>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }}
            className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur-md md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.value} className="bg-ink-900/40 p-5 md:p-6">
                <div className="font-display text-3xl font-bold md:text-4xl">{s.value}</div>
                <div className="mt-1 text-sm leading-snug text-white/65">{L(s.label)}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------- DIVISIONS ---------- */}
      <section className="py-24 md:py-32">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow={t("home.divisions.eyebrow")} title={t("home.divisions.title")} intro={t("home.divisions.intro")} />
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {DIVISIONS.map((d, i) => (
              <Reveal key={d.slug} delay={(i % 3) * 0.08} className={i === 0 ? "lg:col-span-2 lg:row-span-2" : ""}>
                <Link to={`/services/${d.slug}`} className="group relative flex h-full min-h-[320px] flex-col justify-end overflow-hidden rounded-3xl text-white">
                  <SmartImage slot={`division.${d.slug}`} alt={L(d.title)} width={i === 0 ? 900 : 520} className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/40 to-ink-900/0" />
                  <div className={`relative p-7 ${i === 0 ? "md:p-10" : ""}`}>
                    <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur"><DynamicIcon name={d.icon} size={22} /></span>
                    <h3 className={`m-0 font-display font-bold ${i === 0 ? "text-3xl md:text-4xl" : "text-2xl"}`}>{L(d.title)}</h3>
                    <p className={`mb-0 mt-2 text-white/75 ${i === 0 ? "max-w-xl text-lg" : "line-clamp-2"}`}>{i === 0 ? L(d.summary) : L(d.tagline)}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-300">
                      {t("cta.learnMore")} <ArrowRight size={16} className="transition group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- ISO CERTIFICATION ---------- */}
      <section className="pb-24 md:pb-32">
        <div className="container-site">
          <Reveal className="grid overflow-hidden rounded-[32px] bg-surface-2 lg:grid-cols-2">
            <div className="p-7 md:p-12 lg:p-14">
              <SectionHeading eyebrow={t("iso.home.eyebrow")} title={t("iso.home.title")} intro={t("iso.home.intro")} />
              <ul className="m-0 mt-7 flex list-none flex-wrap gap-2 p-0">
                {ISO_STANDARDS.map(({ key, code }) => <li key={key} dir="ltr" className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-fg">{code}</li>)}
              </ul>
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                <WhatsAppButton message={t("whatsapp.iso")} label={t("iso.ctaMain")} />
                <Link to={ISO_PATH} className="inline-flex items-center gap-2 font-semibold text-accent">{t("iso.home.cta")} <ArrowRight size={18} className="rtl:rotate-180" /></Link>
              </div>
            </div>
            <SmartImage slot="iso.audit" alt={t("iso.nav")} width={640} className="min-h-[300px] w-full" />
          </Reveal>
        </div>
      </section>

      {/* ---------- FREIGHT (dark) ---------- */}
      <section className="relative isolate overflow-hidden bg-ink-900 py-24 text-white md:py-32">
        <div className="bg-grid absolute inset-0 -z-10 opacity-60" />
        <div className="absolute -top-40 end-0 -z-10 h-[500px] w-[500px] rounded-full bg-brand-500/20 blur-[120px]" />
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading light eyebrow={t("home.freight.eyebrow")} title={t("home.freight.title")} intro={t("home.freight.intro")} />
            <Reveal delay={0.1}>
              <ul className="mt-8 grid list-none gap-3 p-0 sm:grid-cols-2">
                {["fcl", "lcl", "air", "road", "customs", "insurance"].map((k) => (
                  <li key={k} className="flex items-center gap-3 text-white/85"><span className="h-1.5 w-1.5 rounded-full bg-brand-300" /> {t(`home.freight.list.${k}`)}</li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-3">
                <WhatsAppButton message={t("whatsapp.freight")} label={t("cta.freightQuote")} />
                <Link to="/freight-forwarding" className="inline-flex h-14 items-center gap-2 rounded-full border border-white/25 px-7 font-semibold transition hover:bg-white/10">
                  {t("cta.learnMore")} <ArrowRight size={18} className="rtl:rotate-180" />
                </Link>
              </div>
            </Reveal>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {modes.map(({ Icon, key, slot }, i) => (
              <Reveal key={key} delay={i * 0.1} className={i === 0 ? "col-span-2" : ""}>
                <div className={`group relative overflow-hidden rounded-3xl ${i === 0 ? "h-72" : "h-56"}`}>
                  <SmartImage slot={slot} alt={t(`freight.modes.${key}`)} width={i === 0 ? 800 : 400} className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 to-transparent" />
                  <div className="absolute bottom-0 flex items-center gap-3 p-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500"><Icon size={19} /></span>
                    <span className="font-display text-lg font-semibold">{t(`freight.modes.${key}`)}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PROCESS ---------- */}
      <section className="bg-surface-2 py-24 md:py-32">
        <div className="container-site">
          <SectionHeading align="center" eyebrow={t("home.process.eyebrow")} title={t("home.process.title")} intro={t("home.process.intro")} />
          <div className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="absolute inset-x-[12%] top-9 hidden h-px bg-gradient-to-r from-transparent via-brand-300 to-transparent lg:block" />
            {steps.map(({ Icon, key }, i) => (
              <Reveal key={key} delay={i * 0.1}>
                <div className="relative h-full rounded-3xl bg-surface p-7 shadow-[0_1px_0_rgba(7,24,43,.04),0_20px_40px_-20px_rgba(7,24,43,.15)]">
                  <div className="flex items-center justify-between">
                    <span className="flex h-[72px] w-[72px] items-center justify-center rounded-2xl bg-ink-800 text-white"><Icon size={28} strokeWidth={1.5} /></span>
                    <span className="font-display text-5xl font-bold text-faint">0{key}</span>
                  </div>
                  <h3 className="mb-2 mt-6 font-display text-xl font-semibold text-fg">{t(`home.process.steps.${key}.title`)}</h3>
                  <p className="m-0 leading-relaxed text-muted">{t(`home.process.steps.${key}.text`)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PRODUCTS ---------- */}
      <section className="py-24 md:py-32">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow={t("home.products.eyebrow")} title={t("home.products.title")} intro={t("home.products.intro")} />
            <Link to="/products" className="inline-flex items-center gap-2 font-semibold text-accent hover:text-accent">
              {t("cta.allProducts")} <ArrowRight size={18} className="rtl:rotate-180" />
            </Link>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-4">
            {CATEGORIES.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 4) * 0.07} className={i === 0 ? "col-span-2" : ""}>
                <Link to={`/products/${c.slug}`} className="group relative block h-64 overflow-hidden rounded-3xl md:h-80">
                  <SmartImage slot={`category.${c.slug}`} alt={L(c.name)} width={i === 0 ? 700 : 360} className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
                    <h3 className="m-0 font-display text-lg font-semibold md:text-xl">{L(c.name)}</h3>
                    {c.children.length > 0 && <p className="mb-0 mt-1 line-clamp-1 text-sm text-white/70">{c.children.map((x) => L(x.name)).join(" · ")}</p>}
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- WHY US + ISTANBUL ---------- */}
      <section className="pb-24 md:pb-32">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="overflow-hidden rounded-[32px]">
              <SmartImage slot="about.istanbul" alt="Istanbul" width={680} aspect={1.1} className="h-full w-full" />
            </div>
            <div className="absolute -bottom-8 end-6 max-w-[280px] rounded-3xl bg-ink-800 p-6 text-white shadow-2xl md:end-[-28px]">
              <div className="font-display text-4xl font-bold text-brand-300">3</div>
              <p className="mb-0 mt-1 text-white/75">{t("home.why.continents")}</p>
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow={t("home.why.eyebrow")} title={t("home.why.title")} intro={t("home.why.intro")} />
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {why.map(({ Icon, key }, i) => (
                <Reveal key={key} delay={i * 0.08}>
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-tint text-accent"><Icon size={22} strokeWidth={1.6} /></span>
                  <h3 className="mb-1.5 mt-4 font-display text-lg font-semibold text-fg">{t(`home.why.items.${key}.title`)}</h3>
                  <p className="m-0 leading-relaxed text-muted">{t(`home.why.items.${key}.text`)}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
