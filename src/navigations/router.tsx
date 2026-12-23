import React, { lazy, Suspense } from "react"
import { createBrowserRouter } from "react-router-dom"
import MainLayout from "@layouts/main_layout"
import HomePage from "@pages/home"

const ServicePage = lazy(() => import("@pages/services"))
const FreightPage = lazy(() => import("@pages/freight"))
const ProductsPage = lazy(() => import("@pages/products"))
const AboutPage = lazy(() => import("@pages/about"))
const ContactPage = lazy(() => import("@pages/contact"))
const IsoPage = lazy(() => import("@pages/iso"))
const FrenchIsoAlias = lazy(() => import("@pages/iso/french_alias"))
const NotFoundPage = lazy(() => import("@pages/error"))

const page = (el: React.ReactNode) => <Suspense fallback={<div className="min-h-screen bg-ink-900" />}>{el}</Suspense>

export default createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "services/:slug", element: page(<ServicePage />) },
      { path: "freight-forwarding", element: page(<FreightPage />) },
      { path: "products", element: page(<ProductsPage />) },
      { path: "products/:category", element: page(<ProductsPage />) },
      { path: "iso-certification", element: page(<IsoPage />) },
      { path: "certification-iso", element: page(<FrenchIsoAlias />) },
      { path: "about", element: page(<AboutPage />) },
      { path: "contact", element: page(<ContactPage />) },
      { path: "*", element: page(<NotFoundPage />) }
    ]
  }
])
