import React, { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { AnimatePresence, motion } from "framer-motion"
import { whatsappLink } from "@constants/contact"
import { WhatsAppIcon } from "./whatsapp_button"

export default function WhatsAppFab() {
  const { t } = useTranslation()
  const [bubble, setBubble] = useState(false)
  useEffect(() => {
    const show = setTimeout(() => setBubble(true), 6000)
    const hide = setTimeout(() => setBubble(false), 16000)
    return () => { clearTimeout(show); clearTimeout(hide) }
  }, [])
  return (
    <div className="fixed bottom-5 z-40 flex items-end gap-3 ltr:right-5 rtl:left-5 rtl:flex-row-reverse">
      <AnimatePresence>
        {bubble && (
          <motion.a href={whatsappLink(t("whatsapp.default"))} target="_blank" rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10 }}
            className="mb-2 hidden max-w-[230px] rounded-2xl rounded-br-sm bg-white px-4 py-3 text-sm text-ink-800 shadow-[0_15px_40px_rgba(7,24,43,.18)] sm:block">
            <b className="block text-[13px] text-[#128C7E]">Trusty Holding</b>
            {t("whatsapp.bubble")}
          </motion.a>
        )}
      </AnimatePresence>
      <a href={whatsappLink(t("whatsapp.default"))} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
        className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_32px_rgba(37,211,102,.5)] transition hover:scale-105">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-25" />
        <WhatsAppIcon size={30} />
      </a>
    </div>
  )
}
