import React from "react"
import { Link } from "react-router-dom"
import { ChevronRight } from "lucide-react"
import BackgroundMedia from "./background_media"
import Reveal from "./reveal"
import type { PhotoSlot, VideoSlot } from "@constants/media"

export default function PageHero({ title, subtitle, eyebrow, imageSlot, imagePosition, videoSlot, crumbs = [], children }: {
  title: React.ReactNode; subtitle?: React.ReactNode; eyebrow?: string; imageSlot?: PhotoSlot; imagePosition?: string; videoSlot?: VideoSlot
  crumbs?: { label: string; to?: string }[]; children?: React.ReactNode
}) {
  return (
    <section className="relative isolate overflow-hidden pb-20 pt-[calc(var(--header-h)+80px)] text-white md:pb-28 md:pt-[calc(var(--header-h)+120px)]">
      <BackgroundMedia imageSlot={imageSlot} imagePosition={imagePosition} videoSlot={videoSlot} overlay="left" />
      <div className="container-site relative">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-white/60">
            {crumbs.map((c, i) => (
              <span key={i} className="inline-flex items-center gap-1.5">
                {i > 0 && <ChevronRight size={14} className="rtl:rotate-180" />}
                {c.to ? <Link to={c.to} className="hover:text-white">{c.label}</Link> : <span className="text-white/90">{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
        <Reveal>
          {eyebrow && <div className="mb-4 text-[13px] font-semibold uppercase tracking-[.22em] text-brand-300">{eyebrow}</div>}
          <h1 className="m-0 max-w-4xl text-balance font-display text-4xl font-bold leading-[1.06] tracking-tight md:text-6xl">{title}</h1>
          {subtitle && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl">{subtitle}</p>}
          {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
        </Reveal>
      </div>
    </section>
  )
}
