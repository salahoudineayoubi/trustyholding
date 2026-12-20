// Single source of truth for contact data. Every call-to-action opens WhatsApp.
export const CONTACT = {
  whatsapp: "905347714987",
  whatsappDisplay: "+90 534 771 49 87",
  phone: "+90 534 771 49 87",
  email: "entrust@trustyholding.com",
  address: "Aksaray Mah. İnkılap Cad. Oto İş Hanı No: 43/1B04 (Dükkan 17), 34096 Fatih / İstanbul, Türkiye",
  // Google Maps listing of the office (link shared by the owner) and the query used for the embedded map.
  mapUrl: "https://maps.app.goo.gl/HgzeovACKLsUYPZP7",
  mapQuery: "Trusty Holding, Aksaray, İnkılap Cd. Oto İş Hanı No: 43/1b04, 34096 Fatih/İstanbul",
  hours: "Mon – Sat · 09:00 – 19:00 (GMT+3)",
  socials: {
    linkedin: "https://www.linkedin.com/company/trustyholding",
    instagram: "https://www.instagram.com/trustyholding",
    facebook: "https://www.facebook.com/trustyholding",
    youtube: "https://www.youtube.com/channel/UC-9jnPmmNX-8XBn6FDtamfA"
  }
}

export const whatsappLink = (text: string) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`
