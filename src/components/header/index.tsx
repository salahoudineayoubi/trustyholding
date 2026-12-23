import React, { useEffect, useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { Drawer, IconButton } from "@mui/material"
import { Menu as MenuIcon, X, ChevronDown, ArrowUpRight } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import Logo from "@components/logo"
import LanguageSelector from "@components/common/language_selector"
import ThemeToggle from "@components/common/theme_toggle"
import DynamicIcon from "@components/common/dynamic_icon"
import WhatsAppButton from "@components/common/whatsapp_button"
import { DIVISIONS } from "@constants/content"
import { useLocalized } from "@utils/i18n_text"

// Transparent over the hero, solid white once scrolled (or when the services menu is open).
export default function Header() {
  const { t } = useTranslation()
  const L = useLocalized()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [mega, setMega] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  useEffect(() => { setOpen(false); setMega(false) }, [pathname])

  const solid = scrolled || mega
  const links = [
    { to: "/freight-forwarding", label: t("nav.freight") },
    { to: "/products", label: t("nav.products") },
    { to: "/iso-certification", label: t("iso.nav") },
    { to: "/about", label: t("nav.about") },
    { to: "/contact", label: t("nav.contact") }
  ]
  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `relative whitespace-nowrap px-3 py-2 text-[15px] font-medium transition ${solid ? "text-fg hover:text-accent" : "text-white/90 hover:text-white"} ${isActive ? "after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:rounded after:bg-brand-500" : ""}`

  return (
    <header onMouseLeave={() => setMega(false)}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid ? "bg-surface/95 shadow-[0_1px_0_rgba(7,24,43,.06),0_10px_30px_rgba(7,24,43,.06)] backdrop-blur-md" : "bg-gradient-to-b from-ink-900/50 to-transparent"}`}>
      <div className="container-site flex h-[var(--header-h)] items-center justify-between gap-2 sm:gap-4">
        <Link to="/" aria-label="Trusty Holding"><Logo variant={solid ? "dark" : "light"} /></Link>

        <nav className="hidden items-center xl:flex">
          <button type="button" onMouseEnter={() => setMega(true)} onClick={() => setMega((v) => !v)} aria-expanded={mega}
            className={`inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent px-3 py-2 text-[15px] font-medium ${solid ? "text-fg" : "text-white/90"}`}>
            {t("nav.services")} <ChevronDown size={16} className={`transition ${mega ? "rotate-180" : ""}`} />
          </button>
          {links.map((l) => <NavLink key={l.to} to={l.to} className={linkCls} onMouseEnter={() => setMega(false)}>{l.label}</NavLink>)}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle light={!solid} />
          <LanguageSelector light={!solid} />
          <WhatsAppButton size="md" label={t("cta.whatsappShort")} className="!hidden md:!inline-flex" />
          <IconButton className="xl:!hidden" onClick={() => setOpen(true)} aria-label="Menu" sx={{ color: solid ? "rgb(var(--c-fg))" : "#fff" }}><MenuIcon /></IconButton>
        </div>
      </div>

      <AnimatePresence>
        {mega && (
          <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full hidden border-t border-line bg-surface shadow-[0_30px_60px_rgba(7,24,43,.12)] xl:block">
            <div className="container-site grid grid-cols-3 gap-2 py-8">
              {DIVISIONS.map((d) => (
                <Link key={d.slug} to={`/services/${d.slug}`} className="group flex gap-4 rounded-2xl p-4 transition hover:bg-surface-2">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-tint text-accent transition group-hover:bg-brand-500 group-hover:text-white"><DynamicIcon name={d.icon} size={22} /></span>
                  <span>
                    <span className="flex items-center gap-1 font-display font-semibold text-fg">{L(d.title)} <ArrowUpRight size={14} className="opacity-0 transition group-hover:opacity-100" /></span>
                    <span className="mt-1 block text-sm leading-snug text-muted">{L(d.tagline)}</span>
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { width: "min(88vw, 380px)", borderRadius: 0 } }}>
        <div className="flex items-center justify-between border-b border-line p-5">
          <Logo />
          <IconButton onClick={() => setOpen(false)} aria-label="Close"><X /></IconButton>
        </div>
        <div className="flex flex-col p-5">
          <div className="mb-2 text-xs font-semibold uppercase tracking-[.2em] text-subtle">{t("nav.services")}</div>
          {DIVISIONS.map((d) => (
            <Link key={d.slug} to={`/services/${d.slug}`} className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-fg hover:bg-surface-2">
              <DynamicIcon name={d.icon} size={18} className="text-accent" /> {L(d.title)}
            </Link>
          ))}
          <div className="my-4 h-px bg-surface-3" />
          {links.map((l) => <NavLink key={l.to} to={l.to} className="rounded-xl px-2 py-2.5 text-lg font-medium text-fg hover:bg-surface-2">{l.label}</NavLink>)}
          <WhatsAppButton className="mt-6 w-full" />
        </div>
      </Drawer>
    </header>
  )
}
