import React from "react"
import { Outlet } from "react-router-dom"
import Header from "@components/header"
import Footer from "@components/footer"
import WhatsAppFab from "@components/common/whatsapp_fab"
import ScrollToTop from "@components/common/scroll_to_top"

export default function MainLayout() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main><Outlet /></main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
