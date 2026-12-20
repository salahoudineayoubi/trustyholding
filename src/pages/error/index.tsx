import React from "react"
import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"
import BackgroundMedia from "@components/common/background_media"
import Seo from "@components/seo"

export default function NotFoundPage() {
  const { t } = useTranslation()
  return (
    <>
    <Seo title="404" noindex />
    <section className="relative isolate flex min-h-[80vh] items-center pt-[var(--header-h)] text-white">
      <BackgroundMedia imageSlot="freight.containers" overlay="soft" />
      <div className="container-site text-center">
        <div className="font-display text-8xl font-bold text-brand-300">404</div>
        <h1 className="mt-4 font-display text-3xl font-bold">{t("notFound.title")}</h1>
        <Link to="/" className="mt-8 inline-flex h-12 items-center rounded-full bg-white px-6 font-semibold text-ink-800">{t("notFound.back")}</Link>
      </div>
    </section>
    </>
  )
}
