// Single source of truth for contact data. Every call-to-action opens WhatsApp.
export const CONTACT = {
  whatsapp: "905347714987",
  whatsappDisplay: "+90 534 771 49 87",
  phone: "+90 534 771 49 87",
  email: "entrust@trustyholding.com",
  address: "Aksaray Mah. Küçüklanga Cad. Peker İş Hanı No: 30, Kat: 3, Daire: 8, Fatih / İstanbul, Türkiye",
  mapQuery: "Aksaray Mah. Küçüklanga Cad. No:30 Fatih İstanbul",
  hours: "Mon – Sat · 09:00 – 19:00 (GMT+3)",
  socials: {
    linkedin: "https://www.linkedin.com/company/trustyholding",
    instagram: "https://www.instagram.com/trustyholding",
    facebook: "https://www.facebook.com/trustyholding",
    youtube: "https://www.youtube.com/channel/UC-9jnPmmNX-8XBn6FDtamfA"
  }
}

export const whatsappLink = (text: string) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`
