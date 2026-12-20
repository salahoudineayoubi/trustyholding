import React from "react"
import { useTranslation } from "react-i18next"
import { whatsappLink } from "@constants/contact"

export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.94.95-3.48-.22-.36a9.43 9.43 0 1 1 7.99 4.41zm8.02-17.45A11.27 11.27 0 0 0 12.04.75C5.8.75.72 5.83.72 12.07c0 2 .52 3.94 1.51 5.66L.62 23.25l5.65-1.48a11.3 11.3 0 0 0 5.77 1.47h.01c6.24 0 11.32-5.08 11.32-11.32 0-3.02-1.18-5.87-3.31-8z"/></svg>
  )
}

type Props = { message?: string; label?: string; variant?: "solid" | "light" | "outline" | "dark"; size?: "md" | "lg"; className?: string }

// The site's only call-to-action: opens WhatsApp with a pre-filled, localized message.
export default function WhatsAppButton({ message, label, variant = "solid", size = "lg", className = "" }: Props) {
  const { t } = useTranslation()
  const styles = {
    solid: "bg-[#25D366] text-white hover:bg-[#1ebe5b] shadow-[0_12px_30px_-8px_rgba(37,211,102,.6)]",
    light: "bg-white text-ink-800 hover:bg-sand",
    outline: "border border-white/30 text-white hover:bg-white/10 backdrop-blur",
    dark: "bg-ink-800 text-white hover:bg-ink-700"
  }
  const sizes = { md: "h-11 px-5 text-[15px]", lg: "h-14 px-7 text-base" }
  return (
    <a href={whatsappLink(message || t("whatsapp.default"))} target="_blank" rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition duration-200 hover:-translate-y-0.5 ${styles[variant]} ${sizes[size]} ${className}`}>
      <WhatsAppIcon size={size === "lg" ? 22 : 19} />
      {label || t("cta.whatsapp")}
    </a>
  )
}
