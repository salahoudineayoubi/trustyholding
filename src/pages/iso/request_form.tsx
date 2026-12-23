import React, { useState } from "react"
import { useTranslation } from "react-i18next"
import { TextField } from "@mui/material"
import WhatsAppButton from "@components/common/whatsapp_button"
import { ISO_MORE, ISO_SECTORS, ISO_STANDARDS } from "@constants/iso"

const SIZES = ["1–10", "11–50", "51–250", "250+"]

// No backend: the answers only build the pre-filled WhatsApp message.
export default function IsoRequestForm() {
  const { t } = useTranslation()
  const [form, setForm] = useState({ standard: "", sector: "", country: "", size: "" })
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const native = { select: { native: true }, inputLabel: { shrink: true } }
  const sector = form.sector === "other" ? t("iso.form.other") : form.sector && t(`iso.sectors.items.${form.sector}`)
  const message = t("iso.form.message", {
    standard: form.standard || t("iso.form.unsure"), sector: sector || "—", country: form.country.trim() || "—", size: form.size || "—"
  })

  return (
    <div className="rounded-[28px] border border-line/70 bg-surface p-6 text-fg shadow-[0_30px_60px_-30px_rgba(7,24,43,.35)] md:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField select id="iso-standard" label={t("iso.form.standard")} value={form.standard} onChange={set("standard")} slotProps={native}>
          <option value="">{t("iso.form.unsure")}</option>
          {[...ISO_STANDARDS, ...ISO_MORE].map((s) => <option key={s.key} value={s.code}>{s.code}</option>)}
        </TextField>
        <TextField select id="iso-sector" label={t("iso.form.sector")} value={form.sector} onChange={set("sector")} slotProps={native}>
          <option value="">—</option>
          {ISO_SECTORS.map((s) => <option key={s.key} value={s.key}>{t(`iso.sectors.items.${s.key}`)}</option>)}
          <option value="other">{t("iso.form.other")}</option>
        </TextField>
        <TextField id="iso-country" label={t("iso.form.country")} value={form.country} onChange={set("country")} autoComplete="country-name" slotProps={{ inputLabel: { shrink: true } }} />
        <TextField select id="iso-size" label={t("iso.form.size")} value={form.size} onChange={set("size")} slotProps={native}>
          <option value="">—</option>
          {SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
        </TextField>
      </div>
      <WhatsAppButton message={message} label={t("iso.form.submit")} className="mt-6 w-full" />
      <p className="mb-0 mt-4 text-center text-sm text-muted">{t("iso.form.note")}</p>
    </div>
  )
}
