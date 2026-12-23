import React from "react"
import { useTranslation } from "react-i18next"
import BackgroundMedia from "./background_media"
import Reveal from "./reveal"
import WhatsAppButton from "./whatsapp_button"
import type { PhotoSlot } from "@constants/media"
import { CONTACT } from "@constants/contact"

export default function CtaBand({ title, text, message, imageSlot = "cta.containers" }: { title?: string; text?: string; message?: string; imageSlot?: PhotoSlot }) {
  const { t } = useTranslation()
  return (
    <section className="container-site pb-24 md:pb-32">
      <div className="relative isolate overflow-hidden rounded-[36px] px-7 py-16 text-white md:px-16 md:py-24">
        <BackgroundMedia imageSlot={imageSlot} overlay="left" />
        <Reveal className="max-w-2xl">
          <h2 className="m-0 text-balance font-display text-3xl font-bold leading-tight md:text-5xl">{title || t("cta.band.title")}</h2>
          <p className="mt-5 text-lg text-white/75">{text || t("cta.band.text")}</p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <WhatsAppButton message={message} />
            <span className="text-white/70">{t("cta.band.or")} <a dir="ltr" href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="font-semibold text-white underline-offset-4 hover:underline">{CONTACT.phone}</a></span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
