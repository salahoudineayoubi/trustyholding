import React from "react"
import Reveal from "./reveal"

export default function SectionHeading({ eyebrow, title, intro, align = "left", light = false }: { eyebrow?: string; title: React.ReactNode; intro?: React.ReactNode; align?: "left" | "center"; light?: boolean }) {
  return (
    <Reveal className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl`}>
      {eyebrow && (
        <div className={`mb-4 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[.2em] ${light ? "text-brand-300" : "text-brand-600"}`}>
          <span className={`h-px w-8 ${light ? "bg-brand-300" : "bg-brand-500"}`} />
          {eyebrow}
        </div>
      )}
      <h2 className={`m-0 text-balance font-display text-3xl font-bold leading-[1.12] tracking-tight md:text-[44px] ${light ? "text-white" : "text-ink-800"}`}>{title}</h2>
      {intro && <p className={`mt-5 text-lg leading-relaxed ${light ? "text-white/70" : "text-slate-600"}`}>{intro}</p>}
    </Reveal>
  )
}
