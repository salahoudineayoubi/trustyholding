import React from "react"
import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin, Youtube } from "lucide-react"
import Logo from "@components/logo"
import { DIVISIONS } from "@constants/content"
import { CONTACT, whatsappLink } from "@constants/contact"
import { useLocalized } from "@utils/i18n_text"
import { WhatsAppIcon } from "@components/common/whatsapp_button"

export default function Footer() {
  const { t } = useTranslation()
  const L = useLocalized()
  const socials = [
    { href: CONTACT.socials.linkedin, Icon: Linkedin, label: "LinkedIn" },
    { href: CONTACT.socials.instagram, Icon: Instagram, label: "Instagram" },
    { href: CONTACT.socials.facebook, Icon: Facebook, label: "Facebook" },
    { href: CONTACT.socials.youtube, Icon: Youtube, label: "YouTube" }
  ]
  const head = "mb-5 mt-0 font-display text-sm font-semibold uppercase tracking-[.18em] text-white"

  return (
    <footer className="bg-ink-900 text-white/65">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Logo variant="light" showTagline />
          <p className="mt-6 max-w-sm leading-relaxed">{t("footer.about")}</p>
          <div className="mt-6 flex gap-2">
            {socials.map(({ href, Icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-brand-500 hover:bg-brand-500 hover:text-white">
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
        <div className="lg:col-span-3">
          <h3 className={head}>{t("nav.services")}</h3>
          <ul className="m-0 list-none space-y-3 p-0">
            {DIVISIONS.map((d) => <li key={d.slug}><Link to={`/services/${d.slug}`} className="hover:text-white">{L(d.title)}</Link></li>)}
          </ul>
        </div>
        <div className="lg:col-span-2">
          <h3 className={head}>{t("footer.company")}</h3>
          <ul className="m-0 list-none space-y-3 p-0">
            <li><Link to="/about" className="hover:text-white">{t("nav.about")}</Link></li>
            <li><Link to="/freight-forwarding" className="hover:text-white">{t("nav.freight")}</Link></li>
            <li><Link to="/iso-certification" className="hover:text-white">{t("iso.nav")}</Link></li>
            <li><Link to="/products" className="hover:text-white">{t("nav.products")}</Link></li>
            <li><Link to="/contact" className="hover:text-white">{t("nav.contact")}</Link></li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h3 className={head}>{t("footer.contact")}</h3>
          <ul className="m-0 list-none space-y-4 p-0 text-[15px]">
            <li><a href={whatsappLink(t("whatsapp.default"))} target="_blank" rel="noopener noreferrer" className="flex gap-3 text-white hover:text-[#25D366]"><span className="text-[#25D366]"><WhatsAppIcon size={18} /></span><span dir="ltr">{CONTACT.whatsappDisplay}</span></a></li>
            <li className="flex gap-3"><Phone size={18} className="shrink-0 text-brand-300" /> <a dir="ltr" href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="hover:text-white">{CONTACT.phone}</a></li>
            <li className="flex gap-3"><Mail size={18} className="shrink-0 text-brand-300" /> <a href={`mailto:${CONTACT.email}`} className="hover:text-white">{CONTACT.email}</a></li>
            <li className="flex gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-brand-300" /> {CONTACT.address}</li>
            <li className="flex gap-3"><Clock size={18} className="shrink-0 text-brand-300" /> {t("hoursValue")}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col justify-between gap-3 py-7 text-sm text-white/40 md:flex-row">
          <p className="m-0">© {new Date().getFullYear()} Trusty Holding™ · {t("footer.rights")}</p>
          <p className="m-0">{t("footer.tagline")}</p>
        </div>
      </div>
    </footer>
  )
}
